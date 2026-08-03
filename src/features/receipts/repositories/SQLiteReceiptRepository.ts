import { getDatabase } from '../../../infrastructure/sqlite/database';
import { Receipt } from '../domain/Receipt';
import { ReceiptRepository } from './ReceiptRepository';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { logger } from '../../../core/logger';
import { ReceiptMapper } from '../mappers/ReceiptMapper';

export class SQLiteReceiptRepository implements ReceiptRepository {
  async getAll(userId: string): Promise<Receipt[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      'SELECT * FROM receipts WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    return rows.map(ReceiptMapper.toDomain);
  }

  async getById(id: string): Promise<Receipt | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM receipts WHERE id = ?',
      [id]
    );
    return row ? ReceiptMapper.toDomain(row) : null;
  }

  async getByFingerprint(fingerprint: string): Promise<Receipt | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM receipts WHERE fingerprint = ?',
      [fingerprint]
    );
    return row ? ReceiptMapper.toDomain(row) : null;
  }

  async create(receipt: Omit<Receipt, 'createdAt' | 'updatedAt' | 'syncStatus'>): Promise<Receipt> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    const newReceipt: Receipt = {
      ...receipt,
      syncStatus: 'PENDING',
      createdAt: now,
      updatedAt: now,
    };

    await db.runAsync(
      `INSERT INTO receipts (
        id, user_id, original_image_path, webp_image_path, cloudinary_url, cloudinary_public_id, pdf_path, pdf_cloudinary_url, raw_ocr_text, parsed_json,
        merchant, amount, category, date, due_date, reference_number, fingerprint, confidence_score,
        sync_status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?, ?)`,
      [
        newReceipt.id,
        newReceipt.userId,
        newReceipt.originalImagePath,
        newReceipt.webpImagePath,
        newReceipt.cloudinaryUrl || null,
        newReceipt.cloudinaryPublicId || null,
        newReceipt.pdfPath || null,
        newReceipt.pdfCloudinaryUrl || null,
        newReceipt.rawOcrText || null,
        newReceipt.parsedJson ? JSON.stringify(newReceipt.parsedJson) : null,
        newReceipt.merchant || null,
        newReceipt.amount || null,
        newReceipt.parsedJson?.category || null,
        newReceipt.date || null,
        newReceipt.dueDate || null,
        newReceipt.referenceNumber || null,
        newReceipt.fingerprint || null,
        newReceipt.confidenceScore || 0,
        now,
        now,
      ]
    );

    await SyncQueue.enqueue('receipt', newReceipt.id, 'INSERT', newReceipt as unknown as Record<string, unknown>);
    logger.info('Created receipt locally in SQLite and queued sync', { id: newReceipt.id });
    return newReceipt;
  }

  async update(id: string, updates: Partial<Receipt>): Promise<Receipt> {
    const db = await getDatabase();
    const existing = await this.getById(id);
    if (!existing) throw new Error(`Receipt ${id} not found`);

    const updated: Receipt = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
      syncStatus: 'PENDING',
    };

    await db.runAsync(
      `UPDATE receipts SET merchant = ?, amount = ?, date = ?, due_date = ?, reference_number = ?, parsed_json = ?, cloudinary_url = ?, cloudinary_public_id = ?, sync_status = 'PENDING', updated_at = ?
       WHERE id = ?`,
      [
        updated.merchant || null,
        updated.amount || null,
        updated.date || null,
        updated.dueDate || null,
        updated.referenceNumber || null,
        updated.parsedJson ? JSON.stringify(updated.parsedJson) : null,
        updated.cloudinaryUrl || null,
        updated.cloudinaryPublicId || null,
        updated.updatedAt,
        id,
      ]
    );

    await SyncQueue.enqueue('receipt', id, 'UPDATE', updated as unknown as Record<string, unknown>);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM receipts WHERE id = ?', [id]);
    await SyncQueue.enqueue('receipt', id, 'DELETE', { id });
    logger.info('Deleted receipt locally and queued sync', { id });
  }

  async search(userId: string, query: string): Promise<Receipt[]> {
    const db = await getDatabase();
    const pattern = `%${query}%`;
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM receipts 
       WHERE user_id = ? AND (merchant LIKE ? OR reference_number LIKE ? OR raw_ocr_text LIKE ?)
       ORDER BY created_at DESC`,
      [userId, pattern, pattern, pattern]
    );
    return rows.map(ReceiptMapper.toDomain);
  }

  async updateRemoteAssets(
    receiptId: string,
    assets: {
      imageUrl?: string;
      imagePublicId?: string;
      pdfUrl?: string;
      syncStatus?: Receipt['syncStatus'];
    }
  ): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();

    const existing = await this.getById(receiptId);
    if (!existing) return;

    const cloudinaryUrl = assets.imageUrl ?? existing.cloudinaryUrl ?? null;
    const cloudinaryPublicId = assets.imagePublicId ?? existing.cloudinaryPublicId ?? null;
    const pdfCloudinaryUrl = assets.pdfUrl ?? existing.pdfCloudinaryUrl ?? null;
    const syncStatus = assets.syncStatus ?? existing.syncStatus;

    await db.runAsync(
      `UPDATE receipts 
       SET cloudinary_url = ?, cloudinary_public_id = ?, pdf_cloudinary_url = ?, sync_status = ?, updated_at = ? 
       WHERE id = ?`,
      [cloudinaryUrl, cloudinaryPublicId, pdfCloudinaryUrl, syncStatus, now, receiptId]
    );

    logger.info('Updated receipt remote assets in SQLite', { receiptId, assets });
  }
}
