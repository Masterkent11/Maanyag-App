export interface FileValidationOptions {
  maxSizeMB?: number;
  allowedMimeTypes?: string[];
  allowedExtensions?: string[];
}

export interface FileValidationResult {
  isValid: boolean;
  error?: string;
}

export class FileValidator {
  private static DEFAULT_MAX_SIZE_MB = 10;
  private static DEFAULT_ALLOWED_MIMES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/heic',
    'application/pdf',
  ];
  private static DEFAULT_ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.pdf'];

  static validate(
    file: { uri: string; mimeType?: string; fileName?: string; fileSize?: number },
    options: FileValidationOptions = {}
  ): FileValidationResult {
    const maxSize = (options.maxSizeMB || this.DEFAULT_MAX_SIZE_MB) * 1024 * 1024;
    const allowedMimes = options.allowedMimeTypes || this.DEFAULT_ALLOWED_MIMES;
    const allowedExtensions = options.allowedExtensions || this.DEFAULT_ALLOWED_EXTENSIONS;

    if (!file.uri || file.uri.trim() === '') {
      return { isValid: false, error: 'Invalid file URI provided' };
    }

    if (file.fileSize !== undefined && file.fileSize <= 0) {
      return { isValid: false, error: 'File is empty or unreadable (0 bytes)' };
    }

    if (file.fileSize !== undefined && file.fileSize > maxSize) {
      const maxMb = options.maxSizeMB || this.DEFAULT_MAX_SIZE_MB;
      return { isValid: false, error: `File size exceeds maximum allowed limit of ${maxMb}MB` };
    }

    if (file.fileName) {
      const ext = '.' + file.fileName.split('.').pop()?.toLowerCase();
      const isExtAllowed = allowedExtensions.some((allowed) => allowed.toLowerCase() === ext);
      if (!isExtAllowed) {
        return { isValid: false, error: `Unsupported file extension (${ext}). Allowed: ${allowedExtensions.join(', ')}` };
      }
    }

    if (file.mimeType) {
      const isMimeAllowed = allowedMimes.some(
        (allowed) => allowed.toLowerCase() === file.mimeType?.toLowerCase() || file.mimeType?.startsWith('image/')
      );
      if (!isMimeAllowed) {
        return { isValid: false, error: `Unsupported file type (${file.mimeType})` };
      }
    }

    return { isValid: true };
  }
}
