export type ProductPageId = 'sankalp' | 'edge' | 'shift';

export type PageId =
  | 'home'
  | 'about'
  | 'process'
  | 'analytics'
  | 'mandates'
  | ProductPageId
  | 'matrix'
  | 'matcher'
  | 'enquiry'
  | 'desk'
  | 'portfolio';

export type AnalyticsTab = 'scorecard' | 'report' | 'predictor';
export type MandatesTab = 'services' | 'matcher';
export type DeskTab = 'charter' | 'disclosures' | 'faqs';

export interface RouteOptions {
  analyticsTab?: AnalyticsTab;
  mandatesTab?: MandatesTab;
  deskTab?: DeskTab;
  preselectMandate?: string;
  prefillNotes?: string;
}

export type NavigateFn = (page: PageId, options?: RouteOptions) => void;
