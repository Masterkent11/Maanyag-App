import { describe, it, expect } from 'vitest';
import { CloudinaryService } from './CloudinaryService';

describe('CloudinaryService Unit Tests', () => {
  it('returns valid metadata with offline fallback when network request fails', async () => {
    const response = await CloudinaryService.uploadImage('file://sample_receipt.jpg');
    expect(response).toBeDefined();
    expect(response.secure_url).toBe('file://sample_receipt.jpg');
    expect(response.public_id).toContain('receipt_');
    expect(response.format).toBe('webp');
  });

  it('handles image deletion request gracefully', async () => {
    const success = await CloudinaryService.deleteImage('receipt_123');
    expect(success).toBe(true);
  });
});
