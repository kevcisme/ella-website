export interface PortfolioPage {
  id: string;
  type: 'cover' | 'spread' | 'single';
  leftPage?: PageContent;
  rightPage?: PageContent;
}

export interface PageContent {
  id: string;
  layout: 'full-image' | 'image-text' | 'text-only' | 'grid' | 'title';
  image?: string;
  title?: string;
  subtitle?: string;
  body?: string;
  number?: string;
}

export interface SpreadData {
  id: number;
  leftPage: PageContent | null;
  rightPage: PageContent | null;
}
