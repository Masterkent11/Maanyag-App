import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CloudinaryService } from './CloudinaryService';

describe('CloudinaryService Unit Tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('uploads image successfully when Cloudinary API returns 200 OK', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        secure_url: 'https://res.cloudinary.com/maanyag/image/upload/v1/receipt.jpg',
        public_id: 'receipt_123',
        format: 'jpg',
        width: 800,
        height: 1200,
      }),
    } as any);

    const response = await CloudinaryService.uploadImage('file://sample_receipt.jpg');
    expect(response).toBeDefined();
    expect(response.secure_url).toBe('https://res.cloudinary.com/maanyag/image/upload/v1/receipt.jpg');
    expect(response.public_id).toBe('receipt_123');
  });

  it('throws error when uploadImage HTTP request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 400,
      text: async () => 'Invalid Upload Preset',
    } as any);

    await expect(CloudinaryService.uploadImage('file://sample_receipt.jpg')).rejects.toThrow('Cloudinary upload HTTP 400');
  });

  it('handles image deletion request gracefully', async () => {
    const success = await CloudinaryService.deleteImage('receipt_123');
    expect(success).toBe(true);
  });

  it('uploads PDF document successfully when Cloudinary API returns 200 OK', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        secure_url: 'https://res.cloudinary.com/maanyag/raw/upload/v1/receipt.pdf',
        public_id: 'pdf_123',
      }),
    } as any);

    const pdfResponse = await CloudinaryService.uploadPDF('file://sample_receipt.pdf');
    expect(pdfResponse).toBeDefined();
    expect(pdfResponse.secure_url).toBe('https://res.cloudinary.com/maanyag/raw/upload/v1/receipt.pdf');
    expect(pdfResponse.public_id).toBe('pdf_123');
  });

  it('throws error when uploadPDF HTTP request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => 'Internal Server Error',
    } as any);

    await expect(CloudinaryService.uploadPDF('file://sample_receipt.pdf')).rejects.toThrow('Cloudinary PDF upload HTTP 500');
  });
});
