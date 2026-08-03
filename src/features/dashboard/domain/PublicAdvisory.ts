export type AdvisoryCategory = 'All' | 'Power' | 'Water' | 'Road' | 'Alert' | 'Grocery' | 'General';

export type AdvisorySeverity = 'urgent' | 'warning' | 'info';

export interface PublicAdvisory {
  _id: string;
  fb_post_id: string;
  provider: string;
  provider_code?: string;
  category: AdvisoryCategory;
  title: string;
  summary: string;
  fullDetails: string;
  advisory_date: string;
  time_window: string;
  affected_areas: string[];
  raw_image_url?: string;
  is_story: boolean;
  posted_at: string;
  severity: AdvisorySeverity;
  isPinned?: boolean;
  contact_number?: string;
  official_link?: string;
}
