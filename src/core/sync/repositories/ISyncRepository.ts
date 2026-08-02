import { SyncItem } from '../SyncQueue';

export interface ISyncRepository {
  getSyncStatus(entityId: string): Promise<SyncItem | null>;
  retrySyncItem(entityId: string): Promise<void>;
}
