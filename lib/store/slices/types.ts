export interface membershipItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  credits: number;
  duration: {
    value: number;
    unit: "seconds" | "minutes" | "hours" | "days" | "months" | "years";
  };
  services: string[];
  isActive: boolean;
  isFreePlan: boolean;
  isDefaultPlan: boolean;
  isSpecialUserAccessPlan: boolean;
  features: String[];
  permissions: {
    isStockScreenerScreen: boolean;
    isMarketSnapshotScreen: boolean;
    isMarketPreOpenScreen: boolean;
    isMarketDerivativeScreen: boolean;
    isMarketDealScreen: boolean;
    isLearningCenterScreen: boolean;
  };
}

export interface UserState {
  id: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  kycStatus: string | null;
  birthdate: string | null;
  address: {
    addressLine1: string | null;
    addressLine2: string | null;
    city: string | null;
    state: string | null;
    postalCode: string | null;
    country: string | null;
  };
  mobileNumber: number | string | null;
  avatarUrl: string | null;
  bio: string | null;
  role: string | null;
  isVerified: boolean | null;
  appSettings?: {
    notifications: {
      email: boolean | null;
      push: boolean | null;
    };
    preferences: {
      theme: "light" | "dark" | null;
      language: string | null;
    };
    receiveNewsletter: boolean | null;
  };
}

export interface Subscription {
  user?: string;
  itemType: string;
  item: object | null;
  startDate: Date;
  endDate: Date;
  status: "active" | "pause" | "expired";
  payment?: object | null;
  credits: number;
}
