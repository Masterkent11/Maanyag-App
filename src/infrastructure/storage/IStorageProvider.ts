export interface StorageUploadResponse {
  url: string;
  providerKey?: string;
  format?: string;
  fileSize?: number;
}

export interface IStorageProvider {
  uploadFile(localUri: string, folder?: string): Promise<StorageUploadResponse>;
  deleteFile(providerKey: string): Promise<boolean>;
}
