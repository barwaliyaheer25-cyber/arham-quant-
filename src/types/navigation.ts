export type PageId = 'home' | 'about' | 'process' | 'analytics' | 'mandates' | 'desk' | 'portfolio';
export type AnalyticsTab = 'scorecard' | 'report' | 'predictor';
export type MandatesTab = 'services' | 'matcher';
export type DeskTab = 'enquire' | 'charter' | 'disclosures' | 'faqs';

export interface RouteOptions {
  analyticsTab?: AnalyticsTab;
  mandatesTab?: MandatesTab;
  deskTab?: DeskTab;
  preselectMandate?: string;
  prefillNotes?: string;
}

export type NavigateFn = (page: PageId, options?: RouteOptions) => void;
