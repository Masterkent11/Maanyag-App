import { IStorageProvider, StorageUploadResponse } from './IStorageProvider';
import { CloudinaryService } from '../cloudinary/CloudinaryService';
import { logger } from '../../core/logger';

export class CloudinaryStorageProvider implements IStorageProvider {
  async uploadFile(localUri: string, folder = 'attachments'): Promise<StorageUploadResponse> {
    logger.info('CloudinaryStorageProvider: Uploading file', { localUri, folder });
    if (localUri.endsWith('.pdf')) {
      const res = await CloudinaryService.uploadPDF(localUri, `attachments/documents`);
      return {
        url: res.secure_url,
        providerKey: res.public_id,
        format: 'pdf',
      };
    }

    const res = await CloudinaryService.uploadImage(localUri, folder);
    return {
      url: res.secure_url,
      providerKey: res.public_id,
      format: res.format,
    };
  }

  async deleteFile(providerKey: string): Promise<boolean> {
    logger.info('CloudinaryStorageProvider: Deleting file', { providerKey });
    return CloudinaryService.deleteImage(providerKey);
  }
}
