export type Topic = 'world' | 'politics' | 'tech' | 'business';
export type LeaningLabel = 'left' | 'center' | 'right' | 'international' | 'unknown';

export type SourceMetadata = {
  slug: string;
  name: string;
  siteUrl: string;
  rssUrl: string;
  country: string;
  leaningLabel: LeaningLabel;
  reliabilityScore: number;
  enabled: boolean;
  topics: Topic[];
};

export type MockClusteredStory = {
  id: string;
  slug: string;
  title: string;
  topic: Topic;
  neutralSummary: string;
  agreedFacts: string[];
  uncertainPoints: string[];
  sources: Array<{
    name: string;
    leaningLabel: LeaningLabel;
  }>;
};
