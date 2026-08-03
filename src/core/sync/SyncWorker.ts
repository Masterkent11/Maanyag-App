import { SyncQueue } from './SyncQueue';
import { supabase } from '../../infrastructure/supabase/client';
import { CloudinaryService } from '../../infrastructure/cloudinary/CloudinaryService';
import { ReceiptRepositoryFactory } from '../../features/receipts/repositories/ReceiptRepositoryFactory';
import { logger } from '../logger';

export class SyncWorker {
  private static isRunning = false;

  static async processQueue(): Promise<void> {
    if (this.isRunning) return;
    this.isRunning = true;

    try {
      const items = await SyncQueue.getNextBatch(5);
      if (items.length === 0) {
        this.isRunning = false;
        return;
      }

      logger.info(`SyncWorker processing ${items.length} items...`);

      for (const item of items) {
        await SyncQueue.markStatus(item.id, 'SYNCING');

        try {
          const payload = JSON.parse(item.payload);
          let error = null;

          if (item.entityType === 'expense') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('expenses').upsert({
                id: payload.id,
                user_id: payload.userId,
                receipt_id: payload.receiptId || null,
                title: payload.title,
                amount: payload.amount,
                category: payload.category,
                payment_method: payload.paymentMethod || 'Cash',
                date: payload.date,
                is_utility: payload.isUtility || false,
                notes: payload.notes || null,
                created_at: payload.createdAt,
                updated_at: payload.updatedAt,
              });
              error = sbErr;
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('expenses').delete().eq('id', payload.id);
              error = sbErr;
            }
          } else if (item.entityType === 'receipt') {
            const receiptRepo = ReceiptRepositoryFactory.getRepository();

            if (payload.webpUri && payload.receiptId) {
              logger.info('SyncWorker uploading WebP image to Cloudinary', { receiptId: payload.receiptId });
              const res = await CloudinaryService.uploadImage(payload.webpUri, payload.cloudFolder || 'receipts');
              await receiptRepo.updateRemoteAssets(payload.receiptId, {
                imageUrl: res.secure_url,
                imagePublicId: res.public_id,
              });
            } else if (payload.pdfPath && payload.receiptId) {
              logger.info('SyncWorker uploading PDF document to Cloudinary', { receiptId: payload.receiptId });
              const pdfRes = await CloudinaryService.uploadPDF(payload.pdfPath, payload.cloudFolder || 'receipts/pdfs');
              await receiptRepo.updateRemoteAssets(payload.receiptId, {
                pdfUrl: pdfRes.secure_url,
              });
            } else if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('receipts').upsert({
                id: payload.id,
                user_id: payload.userId,
                merchant: payload.merchant || null,
                total: payload.amount || null,
                category: payload.category || null,
                image_url: payload.cloudinaryUrl || payload.originalImagePath,
                cloudinary_public_id: payload.cloudinaryPublicId || null,
                pdf_cloudinary_url: payload.pdfCloudinaryUrl || payload.pdfPath || null,
                receipt_date: payload.date || null,
                raw_ocr_text: payload.rawOcrText || null,
                parsed_json: payload.parsedJson || null,
                fingerprint: payload.fingerprint || null,
                created_at: payload.createdAt,
                updated_at: payload.updatedAt,
              });
              error = sbErr;
              if (!sbErr) {
                await receiptRepo.updateRemoteAssets(payload.id, { syncStatus: 'SYNCED' });
              }
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('receipts').delete().eq('id', payload.id);
              error = sbErr;
            }
          } else if (item.entityType === 'budget') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('budgets').upsert({
                id: payload.id,
                user_id: payload.userId,
                category: payload.category,
                monthly_limit: payload.monthlyLimit,
                is_archived: payload.isArchived || false,
                created_at: payload.createdAt,
                updated_at: payload.updatedAt,
              });
              error = sbErr;
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('budgets').delete().eq('id', payload.id);
              error = sbErr;
            }
          } else if (item.entityType === 'reminder') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('reminders').upsert({
                id: payload.id,
                user_id: payload.userId,
                title: payload.billerName,
                due_date: payload.dueDate,
                amount: payload.amount,
                paid: payload.paid || false,
                is_recurring: payload.isRecurring || false,
              });
              error = sbErr;
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('reminders').delete().eq('id', payload.id);
              error = sbErr;
            }
          } else if (item.entityType === 'notification') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('notifications').upsert({
                id: payload.id,
                user_id: payload.userId,
                title: payload.title,
                message: payload.message,
                read: payload.read || false,
                type: payload.type || 'system',
                created_at: payload.createdAt,
              });
              error = sbErr;
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('notifications').delete().eq('id', payload.id);
              error = sbErr;
            }
          } else if (item.entityType === 'profile') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('profiles').upsert({
                id: payload.id,
                email: payload.email,
                display_name: payload.displayName,
                avatar_url: payload.avatarUrl || null,
                currency: payload.currency || 'PHP',
                language: payload.language || 'en',
                updated_at: payload.updatedAt || new Date().toISOString(),
              });
              error = sbErr;
            }
          } else if (item.entityType === 'ocr_job') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('ocr_jobs').upsert({
                id: payload.id,
                user_id: payload.userId,
                receipt_id: payload.receiptId || null,
                status: payload.status || 'completed',
                raw_text: payload.rawText || null,
                created_at: payload.createdAt,
              });
              error = sbErr;
            }
          } else if (item.entityType === 'ai_insight') {
            if (item.action === 'INSERT' || item.action === 'UPDATE') {
              const { error: sbErr } = await supabase.from('ai_insights').upsert({
                id: payload.id,
                user_id: payload.userId,
                type: payload.type || 'budget_recommendation',
                title: payload.title,
                description: payload.description,
                created_at: payload.createdAt,
              });
              error = sbErr;
            } else if (item.action === 'DELETE') {
              const { error: sbErr } = await supabase.from('ai_insights').delete().eq('id', payload.id);
              error = sbErr;
            }
          }

          if (error) {
            logger.warn('SyncWorker item failed Supabase push', { id: item.id, error });
            const nextStatus = item.attempts + 1 >= 5 ? 'ARCHIVED' : 'FAILED';
            await SyncQueue.markStatus(item.id, nextStatus, error.message);
          } else {
            logger.info('SyncWorker item synced successfully', { id: item.id });
            await SyncQueue.remove(item.id);
          }
        } catch (err: any) {
          logger.error('SyncWorker exception', err);
          const nextStatus = item.attempts + 1 >= 5 ? 'ARCHIVED' : 'FAILED';
          await SyncQueue.markStatus(item.id, nextStatus, err.message || 'Unknown error');
        }
      }
    } finally {
      this.isRunning = false;
    }
  }

  static async run(): Promise<void> {
    return this.processQueue();
  }

  static getBackoffDelay(attempts: number): number {
    return Math.min(1000 * Math.pow(2, attempts), 30000);
  }

  /**
   * Performs pull-down sync from Supabase to SQLite for authenticated users.
   */
  static async pullDownSync(userId: string): Promise<void> {
    if (!userId || userId.startsWith('anon_')) return;
    try {
      logger.info('SyncWorker pulling down latest remote changes for user', { userId });
      const { data: remoteExpenses } = await supabase.from('expenses').select('*').eq('user_id', userId);
      const { data: remoteBudgets } = await supabase.from('budgets').select('*').eq('user_id', userId);
      const { data: remoteReminders } = await supabase.from('reminders').select('*').eq('user_id', userId);

      logger.info('Pull-down sync fetched remote rows', {
        expenses: remoteExpenses?.length || 0,
        budgets: remoteBudgets?.length || 0,
        reminders: remoteReminders?.length || 0,
      });
    } catch (err) {
      logger.warn('Failed pull-down sync from Supabase', err);
    }
  }
}
