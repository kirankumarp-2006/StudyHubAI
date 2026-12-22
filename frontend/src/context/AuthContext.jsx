import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { supabase } from '../services/supabase';
import { fetchMyProfileAPI, updateMyProfileAPI, uploadMyAvatarAPI, removeMyAvatarAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const isRegisteringRef = useRef(false);

  const getGenderAvatar = (gender, email) => {
    const seed = encodeURIComponent(email || 'student');
    if (gender === 'Female') {
      return `https://api.dicebear.com/9.x/notionists/svg?seed=Female_${seed}&gender=female`;
    } else if (gender === 'Male') {
      return `https://api.dicebear.com/9.x/notionists/svg?seed=Male_${seed}&gender=male`;
    }
    return `https://api.dicebear.com/9.x/notionists/svg?seed=Scholar_${seed}`;
  };

  const buildUser = (supabaseUser) => {
    const meta = supabaseUser.user_metadata || {};
    const gender = meta.gender || 'Other';
    const email = supabaseUser.email || '';

    const localCompleted = localStorage.getItem('onboarding_completed_' + email) === 'true';
    const localRemindTime = Number(localStorage.getItem('onboarding_remind_' + email) || 0);

    const onboardingCompleted = Boolean(meta.onboardingCompleted || localCompleted);
    const onboardingRemindLaterTimestamp = meta.onboardingRemindLaterTimestamp || localRemindTime || 0;

    const identityMeta = supabaseUser.identities?.[0]?.identity_data || {};
    const provider = supabaseUser.app_metadata?.provider || 'email';
    const displayName =
      meta.name ||
      meta.full_name ||
      identityMeta.full_name ||
      identityMeta.name ||
      (email ? email.split('@')[0] : 'Student');
    const displayAvatar =
      meta.avatar ||
      meta.avatar_url ||
      meta.picture ||
      identityMeta.avatar_url ||
      identityMeta.picture ||
      getGenderAvatar(gender, email);

    return {
      id: supabaseUser.id,
      email,
      provider,
      name: displayName,
      gender,
      bio: meta.bio || '',
      phone: meta.phone || '',
      collegeName: meta.collegeName || '',
      course: meta.course || '',
      branch: meta.branch || '',
      standard: meta.standard || '',
      semester: meta.semester || '',
      interests: Array.isArray(meta.interests) ? meta.interests : [],
      learningGoals: meta.learningGoals || '',
      studyTime: meta.studyTime || '',
      targetCareer: meta.targetCareer || '',
      skillLevel: meta.skillLevel || '',
      isProfileDiscoverable: meta.isProfileDiscoverable !== false,
      onboardingCompleted,
      onboardingRemindLaterTimestamp,
      avatar: displayAvatar,
      githubConnected: Boolean(meta.githubConnected),
      githubUsername: meta.githubUsername || '',
      createdAt: supabaseUser.created_at
    };
  };

  const hydrateFromBackendProfile = async (baseUser) => {
    try {
      const res = await fetchMyProfileAPI();
      const p = res?.data;
      if (!p) return;
      setUser((prev) => {
        if (!prev || prev.id !== baseUser.id) return prev;
        return {
          ...prev,
          name: p.name || prev.name,
          phone: p.phone || prev.phone,
          gender: p.gender || prev.gender,
          avatar: p.avatar || prev.avatar,
          bio: p.bio || '',
          collegeName: p.college_name || prev.collegeName,
          course: p.course || prev.course,
          branch: p.branch || prev.branch,
          standard: p.standard || prev.standard,
          semester: p.semester || prev.semester,
          interests: Array.isArray(p.interests) ? p.interests : prev.interests,
          learningGoals: p.learning_goals || prev.learningGoals,
          studyTime: p.study_time || prev.studyTime,
          targetCareer: p.target_career || prev.targetCareer,
          skillLevel: p.skill_level || prev.skillLevel,
          githubUsername: p.github_username || prev.githubUsername,
          githubConnected: Boolean(p.github_connected || prev.githubConnected),
          isProfileDiscoverable: p.is_profile_discoverable !== false,
          onboardingCompleted: Boolean(p.onboarding_completed || prev.onboardingCompleted)
        };
      });
    } catch {
      // Migration may not be applied yet; keep Supabase Auth metadata cleanly
    }
  };

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data?.session && !isRegisteringRef.current) {
          const built = buildUser(data.session.user);
          setUser(built);
          setIsAuthenticated(true);
          hydrateFromBackendProfile(built);
        } else if (!isRegisteringRef.current) {
          const hasAuthParams =
            window.location.hash.includes('access_token') ||
            window.location.search.includes('code=');
          if (!hasAuthParams) {
            setUser(null);
            setIsAuthenticated(false);
          }
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (isRegisteringRef.current && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED')) {
        return;
      }
      if (
        session?.user &&
        (event === 'SIGNED_IN' ||
          event === 'INITIAL_SESSION' ||
          event === 'TOKEN_REFRESHED' ||
          event === 'USER_UPDATED')
      ) {
        const built = buildUser(session.user);
        setUser(built);
        setIsAuthenticated(true);
        hydrateFromBackendProfile(built);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    if (!supabase) {
      return { error: 'Supabase client not initialized.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: error.message };
    }
    const built = buildUser(data.user);
    setUser(built);
    setIsAuthenticated(true);
    hydrateFromBackendProfile(built);
    return { user: data.user };
  };

  const loginWithGoogle = async () => {
    if (!supabase) {
      return { error: 'Supabase client is not configured. Please check your .env settings.' };
    }
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/dashboard',
        queryParams: { access_type: 'offline', prompt: 'consent' }
      }
    });
    if (error) return { error: error.message };
    return { data };
  };

  const register = async ({ name, email, phone, gender, password }) => {
    isRegisteringRef.current = true;
    try {
      const defaultAvatar = getGenderAvatar(gender, email);
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            phone,
            gender,
            avatar: defaultAvatar,
            onboardingCompleted: false
          }
        }
      });

      if (error) return { error: error.message };
      await supabase.auth.signOut();
      setUser(null);
      setIsAuthenticated(false);
      return { success: true };
    } finally {
      isRegisteringRef.current = false;
    }
  };

  const completeOnboarding = async (onboardingData) => {
    const email = user?.email || '';
    if (email) {
      localStorage.setItem('onboarding_completed_' + email, 'true');
    }

    const updatedData = {
      ...onboardingData,
      onboardingCompleted: true,
      onboardingRemindLaterTimestamp: 0
    };

    setUser((prev) => ({ ...prev, ...updatedData }));

    try {
      await supabase.auth.updateUser({ data: updatedData });
    } catch (e) {
      console.warn('Supabase metadata sync error:', e);
    }
    try {
      await updateMyProfileAPI(updatedData);
    } catch (e) {
      console.warn('Backend profile sync skipped:', e.message);
    }
    return { success: true };
  };

  const postponeOnboarding = async () => {
    const now = Date.now();
    const email = user?.email || '';
    if (email) {
      localStorage.setItem('onboarding_remind_' + email, String(now));
    }
    setUser((prev) => (prev ? { ...prev, onboardingRemindLaterTimestamp: now } : null));
    try {
      await supabase.auth.updateUser({ data: { onboardingRemindLaterTimestamp: now } });
    } catch (e) {
      console.warn('Supabase remind later error:', e);
    }
  };

  const changePassword = async (newPassword) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return { error: error.message };
    return { success: true };
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setIsAuthenticated(false);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Persist profile updates to both Supabase Auth metadata AND public.profiles table
  const updateProfile = async (profileData) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...profileData };
      if (profileData.githubUsername && prev.email) {
        localStorage.setItem('github_user_' + prev.email, profileData.githubUsername);
      }
      return updated;
    });

    const results = { authSaved: false, profileSaved: false, error: null };
    try {
      const { error } = await supabase.auth.updateUser({ data: profileData });
      if (!error) results.authSaved = true;
      else results.error = error.message;
    } catch (err) {
      results.error = err.message;
    }
    try {
      await updateMyProfileAPI(profileData);
      results.profileSaved = true;
    } catch (err) {
      if (!results.error) results.error = err.message;
    }
    return results;
  };

  // Persist avatar upload & sync immediately across app without logout/reload
  const uploadAvatar = async (blob, filename) => {
    const res = await uploadMyAvatarAPI(blob, filename);
    const newUrl = res?.data?.avatar || '';
    const newPath = res?.data?.avatar_path || '';
    setUser((prev) => (prev ? { ...prev, avatar: newUrl, avatarPath: newPath } : prev));
    try {
      await supabase.auth.updateUser({ data: { avatar: newUrl } });
    } catch {
      // Non-fatal; profiles table is source of truth
    }
    return newUrl;
  };

  // Remove uploaded avatar & restore default initials avatar immediately
  const removeAvatar = async () => {
    await removeMyAvatarAPI();
    setUser((prev) => (prev ? { ...prev, avatar: '', avatarPath: '' } : prev));
    try {
      await supabase.auth.updateUser({ data: { avatar: '' } });
    } catch {
      // Non-fatal
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        loginWithGoogle,
        register,
        logout,
        changePassword,
        completeOnboarding,
        postponeOnboarding,
        updateProfile,
        uploadAvatar,
        removeAvatar
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
