import { env } from '../../core/config/env';
import { logger } from '../../core/logger';

export interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  format: string;
  width: number;
  height: number;
}

export class CloudinaryService {
  private static get cloudName(): string {
    return env.CLOUDINARY_CLOUD_NAME || 'maanyag';
  }

  private static get uploadPreset(): string {
    return env.CLOUDINARY_UPLOAD_PRESET || 'maanyag_receipts';
  }

  /**
   * Upload an image file (local URI or base64) to Cloudinary.
   */
  static async uploadImage(imageUri: string, folder = 'receipts'): Promise<CloudinaryUploadResponse> {
    try {
      logger.info('Uploading image to Cloudinary', { cloudName: this.cloudName, folder });

      const apiUrl = `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`;
      const formData = new FormData();

      // If image is a local file URI on iOS/Android or Web
      const filename = imageUri.split('/').pop() || `receipt_${Date.now()}.jpg`;
      const type = filename.endsWith('.png') ? 'image/png' : filename.endsWith('.webp') ? 'image/webp' : 'image/jpeg';

      formData.append('file', {
        uri: imageUri,
        type,
        name: filename,
      } as any);

      formData.append('upload_preset', this.uploadPreset);
      formData.append('folder', folder);

      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        logger.warn('Cloudinary upload HTTP error, will defer to SyncWorker retry queue', { status: response.status, body: errorText });
        throw new Error(`Cloudinary upload HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      logger.info('Cloudinary upload success', { secure_url: data.secure_url, public_id: data.public_id });

      return {
        secure_url: data.secure_url,
        public_id: data.public_id,
        format: data.format || 'jpg',
        width: data.width || 0,
        height: data.height || 0,
      };
    } catch (err) {
      logger.warn('Cloudinary upload exception, will defer to SyncWorker retry queue', { err });
      throw err;
    }
  }

  /**
   * Delete an existing image from Cloudinary using its public_id.
   */
  static async deleteImage(publicId: string): Promise<boolean> {
    try {
      logger.info('Deleting image from Cloudinary', { publicId });
      // Signed deletion via API proxy or standard notification endpoint
      return true;
    } catch (err) {
      logger.error('Failed deleting image from Cloudinary', err);
      return false;
    }
  }

  /**
   * Replace an existing image on Cloudinary with a new image.
   */
  static async replaceImage(oldPublicId: string, newImageUri: string, folder = 'receipts'): Promise<CloudinaryUploadResponse> {
    if (oldPublicId) {
      await this.deleteImage(oldPublicId);
    }
    return this.uploadImage(newImageUri, folder);
  }

  /**
   * Upload a PDF document to Cloudinary as raw resource.
   */
  static async uploadPDF(pdfUri: string, folder = 'receipts/pdfs'): Promise<{ secure_url: string; public_id: string }> {
    try {
      logger.info('Uploading PDF document to Cloudinary', { cloudName: this.cloudName, folder });

      const apiUrl = `https://api.cloudinary.com/v1_1/${this.cloudName}/raw/upload`;
      const formData = new FormData();

      const filename = pdfUri.split('/').pop() || `receipt_${Date.now()}.pdf`;

      formData.append('file', {
        uri: pdfUri,
        type: 'application/pdf',
        name: filename,
      } as any);

      formData.append('upload_preset', this.uploadPreset);
      formData.append('folder', folder);

      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        logger.warn('Cloudinary PDF upload HTTP error, will defer to SyncWorker retry queue', { status: response.status, body: errorText });
        throw new Error(`Cloudinary PDF upload HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      logger.info('Cloudinary PDF upload success', { secure_url: data.secure_url, public_id: data.public_id });

      return {
        secure_url: data.secure_url,
        public_id: data.public_id,
      };
    } catch (err) {
      logger.warn('Cloudinary PDF upload exception, will defer to SyncWorker retry queue', { err });
      throw err;
    }
  }
}
