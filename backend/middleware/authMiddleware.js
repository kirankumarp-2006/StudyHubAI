import supabase, { createUserSupabaseClient, isSupabaseConfigured } from '../config/supabase.js';

/**
 * Extract bearer token from Authorization header.
 */
const extractBearerToken = (req) => {
  const header = req.headers.authorization || req.headers.Authorization || '';
  if (typeof header === 'string' && header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
};

/**
 * Mandatory auth middleware for all protected StudyHub AI API endpoints.
 * Verifies the JWT against Supabase Auth and attaches:
 *   - req.user (authenticated Supabase user object)
 *   - req.accessToken (verified JWT)
 *   - req.supabase (RLS-scoped Supabase client acting as req.user)
 */
export const requireAuth = async (req, res, next) => {
  try {
    if (!isSupabaseConfigured || !supabase) {
      return res.status(503).json({
        success: false,
        code: 'SUPABASE_NOT_CONFIGURED',
        message: 'Supabase authentication is not configured on the server.'
      });
    }

    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({
        success: false,
        code: 'AUTH_REQUIRED',
        message: 'Authentication token is required. Please log in.'
      });
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_TOKEN',
        message: 'Your session has expired or is invalid. Please log in again.'
      });
    }

    req.user = data.user;
    req.accessToken = token;
    req.supabase = createUserSupabaseClient(token);
    return next();
  } catch (err) {
    console.error('Auth middleware error:', err.message);
    return res.status(401).json({
      success: false,
      code: 'AUTH_ERROR',
      message: 'Authentication verification failed.'
    });
  }
};

/**
 * Helper to translate missing-table / migration-not-run errors into
 * a clear, actionable HTTP response for the frontend.
 */
export const handleSupabaseError = (res, error, fallbackMessage = 'Database request failed') => {
  const code = error?.code || '';
  const msg = error?.message || fallbackMessage;

  if (
    code === '42P01' || // undefined_table
    code === '42883' || // undefined_function
    code === 'PGRST205' || // table not found in schema cache
    code === 'PGRST202' || // function not found in schema cache
    msg.includes('does not exist') ||
    msg.includes('Could not find the table') ||
    msg.includes('Could not find the function')
  ) {
    return res.status(503).json({
      success: false,
      code: 'MIGRATION_REQUIRED',
      message: 'Database tables are not set up yet. Please run backend/models/migrations/001_studyhub_complete_migration.sql in your Supabase SQL Editor.',
      details: msg
    });
  }

  if (code === '42501' || msg.toLowerCase().includes('row-level security') || msg.toLowerCase().includes('permission denied')) {
    return res.status(403).json({
      success: false,
      code: 'FORBIDDEN',
      message: msg || 'You do not have permission to perform this action.'
    });
  }

  if (code === '23505') {
    return res.status(409).json({
      success: false,
      code: 'CONFLICT',
      message: 'This record already exists.'
    });
  }

  if (msg.toLowerCase().includes('not found')) {
    return res.status(404).json({
      success: false,
      code: 'NOT_FOUND',
      message: msg
    });
  }

  return res.status(error?.status || 400).json({
    success: false,
    message: msg
  });
};
