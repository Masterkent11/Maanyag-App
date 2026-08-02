import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SQLiteExpenseRepository } from './SQLiteExpenseRepository';

const mockGetAllAsync = vi.fn();
const mockGetFirstAsync = vi.fn();
const mockRunAsync = vi.fn();

vi.mock('../../../infrastructure/sqlite/database', () => ({
  getDatabase: vi.fn().mockResolvedValue({
    getAllAsync: (...args: any[]) => mockGetAllAsync(...args),
    getFirstAsync: (...args: any[]) => mockGetFirstAsync(...args),
    runAsync: (...args: any[]) => mockRunAsync(...args),
  }),
}));

vi.mock('../../../core/sync/SyncQueue', () => ({
  SyncQueue: {
    enqueue: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('SQLiteExpenseRepository Unit Tests', () => {
  const repo = new SQLiteExpenseRepository();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getAll maps SQLite rows to Expense entities with paymentMethod', async () => {
    mockGetAllAsync.mockResolvedValueOnce([
      {
        id: 'exp_100',
        user_id: 'usr_1',
        receipt_id: 'rcpt_1',
        title: 'Electricity Bill',
        amount: 1840.0,
        category: 'Electricity',
        payment_method: 'Cash',
        date: '2026-08-01',
        is_utility: 1,
        notes: null,
        sync_status: 'PENDING',
        created_at: '2026-08-01T00:00:00Z',
        updated_at: '2026-08-01T00:00:00Z',
      },
    ]);

    const result = await repo.getAll('usr_1');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Electricity Bill');
    expect(result[0].paymentMethod).toBe('Cash');
    expect(result[0].isUtility).toBe(true);
  });

  it('create inserts into expenses table and enqueues sync task', async () => {
    mockRunAsync.mockResolvedValue({ changes: 1 });

    const created = await repo.create({
      id: 'exp_new',
      userId: 'usr_1',
      title: 'Water Bill',
      amount: 420.0,
      category: 'Water',
      paymentMethod: 'GCash',
      date: '2026-08-02',
      isUtility: true,
    });

    expect(created.id).toBe('exp_new');
    expect(created.paymentMethod).toBe('GCash');
    expect(mockRunAsync).toHaveBeenCalled();
  });

  it('delete removes expense row and enqueues DELETE action', async () => {
    mockRunAsync.mockResolvedValue({ changes: 1 });
    await repo.delete('exp_100');
    expect(mockRunAsync).toHaveBeenCalledWith('DELETE FROM expenses WHERE id = ?', ['exp_100']);
  });
});
