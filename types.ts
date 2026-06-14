
export type Language = 'en' | 'ar';

export interface AppInfo {
  name: string;
  website: string;
  email: string;
  entityType: 'Company' | 'Individual';
  devName: string;
  category: string;
  logoUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Feature {
  id: string;
  labelEn: string;
  labelAr: string;
  icon: string;
  triggers?: string[];
}

export interface DataCategory {
  id: string;
  labelEn: string;
  labelAr: string;
  autoTriggers?: string[]; 
}

export interface Law {
  id: string;
  nameEn: string;
  nameAr: string;
  region: string;
  categoryEn: string;
  categoryAr: string;
  descriptionEn: string;
  descriptionAr: string;
  simplifiedExplanationEn: string;
  simplifiedExplanationAr: string;
  color: string;
}

export interface PolicyState {
  appInfo: AppInfo;
  selectedFeatures: string[];
  selectedAudiences: string[];
  selectedData: string[];
  selectedThirdParties: string[];
  selectedLaws: string[];
  selectedDisclaimers: string[];
  socialLinks: SocialLink[];
  language: Language;
  customNotes: Record<string, string>;
}

export enum WizardStep {
  INFO = 0,
  OBJECTIVE = 1,
  AUDIENCE = 2,
  FEATURES = 3,
  DATA = 4,
  THIRD_PARTY = 5,
  LAWS = 6,
  SOCIAL = 7,
  DISCLAIMER = 8,
  EXPORT = 9
}
