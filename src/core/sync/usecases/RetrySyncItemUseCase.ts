import { ISyncRepository } from '../repositories/ISyncRepository';
import { SQLiteSyncRepository } from '../repositories/SQLiteSyncRepository';

export class RetrySyncItemUseCase {
  constructor(private syncRepo: ISyncRepository = new SQLiteSyncRepository()) {}

  async execute(entityId: string): Promise<void> {
    await this.syncRepo.retrySyncItem(entityId);
  }
}
