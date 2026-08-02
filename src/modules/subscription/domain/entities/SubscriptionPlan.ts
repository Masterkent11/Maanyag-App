export interface SubscriptionPlanProps {
  id: 'monthly' | 'lifetime';
  name: string;
  price: string;
  period?: string;
  badge?: string;
  savingsPercentage?: number;
  isPopular?: boolean;
}

export class SubscriptionPlan {
  private readonly props: SubscriptionPlanProps;

  constructor(props: SubscriptionPlanProps) {
    this.props = Object.freeze({ ...props });
  }

  public get id(): 'monthly' | 'lifetime' {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get price(): string {
    return this.props.price;
  }

  public get period(): string | undefined {
    return this.props.period;
  }

  public get badge(): string | undefined {
    return this.props.badge;
  }

  public get savingsPercentage(): number | undefined {
    return this.props.savingsPercentage;
  }

  public get isPopular(): boolean | undefined {
    return this.props.isPopular;
  }
}
