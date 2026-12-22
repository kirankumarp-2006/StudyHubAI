import multer from 'multer';
import path from 'path';

const storage = multer.memoryStorage();

// Strict image filter for Gallery uploads
const imageFileFilter = (req, file, cb) => {
  const allowedExt = /\.(jpe?g|png|webp)$/i;
  const allowedMime = /^image\/(jpeg|jpg|png|webp)$/i;
  const extOk = allowedExt.test(path.extname(file.originalname));
  const mimeOk = allowedMime.test(file.mimetype);

  if (extOk && mimeOk) {
    return cb(null, true);
  }
  return cb(new Error('Only JPG, JPEG, PNG, and WebP images are allowed.'));
};

// Broad academic document filter for secure file sharing & document manager
const ALLOWED_ACADEMIC_EXT = /\.(pdf|docx?|pptx?|xlsx?|csv|txt|md|zip|jpe?g|png|webp)$/i;
const ALLOWED_ACADEMIC_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'text/csv',
  'text/markdown',
  'application/zip',
  'application/x-zip-compressed',
  'image/jpeg',
  'image/png',
  'image/webp'
]);

const academicFileFilter = (req, file, cb) => {
  const extOk = ALLOWED_ACADEMIC_EXT.test(path.extname(file.originalname));
  const mimeOk =
    ALLOWED_ACADEMIC_MIMES.has(file.mimetype) ||
    file.mimetype === 'application/octet-stream'; // some OSes send octet-stream for .md/.csv

  if (extOk && mimeOk) {
    return cb(null, true);
  }
  return cb(
    new Error(
      'Unsupported file type. Allowed: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, CSV, TXT, MD, ZIP, JPG, PNG, WebP.'
    )
  );
};

export const sanitizeFileName = (name = 'file') => {
  const base = path.basename(name);
  return base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 140);
};

export const inferFileType = (fileName = '', mimeType = '') => {
  const ext = path.extname(fileName).toLowerCase().replace('.', '');
  if (['pdf'].includes(ext) || mimeType === 'application/pdf') return 'pdf';
  if (['doc', 'docx'].includes(ext)) return 'doc';
  if (['ppt', 'pptx'].includes(ext)) return 'ppt';
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'sheet';
  if (['jpg', 'jpeg', 'png', 'webp'].includes(ext) || mimeType.startsWith('image/')) return 'image';
  if (['zip'].includes(ext)) return 'zip';
  if (['txt', 'md'].includes(ext)) return 'text';
  return ext || 'file';
};

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB for gallery images
  fileFilter: imageFileFilter
});

export const uploadAvatar = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max for profile pictures
  fileFilter: imageFileFilter
});

/**
 * Inspect actual binary magic bytes to confirm the file really is JPEG, PNG, or WebP.
 * Prevents spoofed file extensions or corrupted/malicious payloads.
 */
export const detectImageMimeFromBytes = (buffer) => {
  if (!buffer || buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { mime: 'image/png', ext: 'png' };
  }
  // WebP: "RIFF"...."WEBP"
  if (
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { mime: 'image/webp', ext: 'webp' };
  }
  return null;
};

export const uploadAcademic = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25 MB for academic files
  fileFilter: academicFileFilter
});
