import type { MockClusteredStory } from '@/lib/types';

export const mockedStoryClusters: MockClusteredStory[] = [
  {
    id: 'cloud-outage-europe',
    slug: 'cloud-outage-europe',
    title: 'Major cloud outage disrupts services across Europe',
    topic: 'tech',
    neutralSummary: 'Several outlets report that a Europe-focused cloud outage disrupted banking, retail, and workplace tools, though the full cause and scope are still developing.',
    agreedFacts: [
      'Multiple digital services were disrupted across several European countries.',
      'A major cloud provider reported ongoing investigation and partial restoration.',
      'Banking, commerce, and workplace tools were among the affected systems.',
    ],
    uncertainPoints: [
      'The full root cause has not been publicly confirmed.',
      'The precise economic impact on businesses is still unclear.',
    ],
    sources: [
      { name: 'Associated Press', leaningLabel: 'center' },
      { name: 'Reuters', leaningLabel: 'center' },
      { name: 'The Guardian', leaningLabel: 'left' },
    ],
  },
  {
    id: 'border-funding-compromise',
    slug: 'border-funding-compromise',
    title: 'Senators release border funding compromise while support remains unclear',
    topic: 'politics',
    neutralSummary: 'Coverage agrees that a bipartisan border-related package has been released, but there is still uncertainty around support, timing, and what may change before any vote.',
    agreedFacts: [
      'A bipartisan group of senators released a new package tied to border policy.',
      'The proposal includes multiple policy components rather than a single funding line.',
      'No final vote timeline has been confirmed yet.',
    ],
    uncertainPoints: [
      'It is unclear whether party leadership will fully back the package.',
      'The package’s prospects in the House remain uncertain.',
    ],
    sources: [
      { name: 'Associated Press', leaningLabel: 'center' },
      { name: 'The Wall Street Journal', leaningLabel: 'right' },
      { name: 'Reuters', leaningLabel: 'center' },
    ],
  },
  {
    id: 'ceasefire-talks-fragile',
    slug: 'ceasefire-talks-fragile',
    title: 'Ceasefire talks show progress, but humanitarian access remains limited',
    topic: 'world',
    neutralSummary: 'Reports indicate movement in ceasefire negotiations while also noting that humanitarian access remains constrained and no final agreement has been signed.',
    agreedFacts: [
      'Negotiators reported progress in ceasefire discussions.',
      'Humanitarian access concerns remain active.',
      'No final agreement has been publicly finalized.',
    ],
    uncertainPoints: [
      'The durability of the reported progress is still unclear.',
      'It remains uncertain when aid access could improve materially.',
    ],
    sources: [
      { name: 'The Guardian', leaningLabel: 'left' },
      { name: 'Reuters', leaningLabel: 'center' },
      { name: 'Associated Press', leaningLabel: 'center' },
    ],
  },
];
