import { PaywallService } from '../infrastructure/services/PaywallService';
import { RevenueCatSubscriptionRepository } from '../infrastructure/repositories/RevenueCatSubscriptionRepository';
import { GetSubscriptionPlansUseCase } from '../application/use-cases/queries/GetSubscriptionPlansUseCase';
import { PurchaseSubscriptionUseCase } from '../application/use-cases/commands/PurchaseSubscriptionUseCase';
import { RestorePurchasesUseCase } from '../application/use-cases/commands/RestorePurchasesUseCase';

class SubscriptionContainer {
  public readonly paywallService = new PaywallService();
  public readonly subscriptionRepository = new RevenueCatSubscriptionRepository(this.paywallService);

  public readonly getSubscriptionPlansUseCase = new GetSubscriptionPlansUseCase(this.subscriptionRepository);
  public readonly purchaseSubscriptionUseCase = new PurchaseSubscriptionUseCase(this.subscriptionRepository);
  public readonly restorePurchasesUseCase = new RestorePurchasesUseCase(this.subscriptionRepository);
}

export const subscriptionContainer = new SubscriptionContainer();
