import type { HomePageData } from './types';

/**
 * Placeholder figures copied from the approved mockup. Later tasks replace
 * this with validated budget data and RSS news; components stay the same.
 */
export const placeholder: HomePageData = {
  siteName: 'Oakland schools ledger',

  headline: {
    updatedOn: '2026-12-18',
    basis: 'Figures from the 2026-27 adopted budget unless noted',
    title:
      'Oakland Unified is cutting to stay solvent, and more cuts are coming',
    summary:
      "The district passed a $1.2 billion budget in June that only balances if it finds $30 million in cuts it hasn't named yet. A state review now rates its risk of running out of money as high.",
    figures: [
      {
        value: { kind: 'money', amount: 1_200_000_000 },
        label: 'Total 2026-27 budget, all funds',
        note: 'Includes grants that can only go to set purposes',
        sourceId: 'oakland-report-2026-06',
      },
      {
        value: { kind: 'money', amount: 874_000_000 },
        label: 'General Fund spending',
        note: 'Down about $99M from last year',
        sourceId: 'oakland-report-2026-06',
      },
      {
        value: { kind: 'money', amount: 37_000_000 },
        label: 'Projected 2026-27 gap',
        note: 'Before $30M in cuts still unnamed',
        sourceId: 'oakland-report-2026-06',
      },
      {
        value: { kind: 'text', text: 'High' },
        label: 'State fiscal risk rating',
        note: 'FCMAT review, Oct 2026',
        sourceId: 'ousd-2026-10',
      },
    ],
  },

  spending: {
    fiscalYear: '2025-26',
    fund: 'General Fund',
    positions: 4_900,
    peopleCategories: ['Salaries', 'Benefits'],
    sourceId: 'cline-staffing',
    categories: [
      {
        name: 'Salaries',
        share: 51,
        description: 'Teachers, aides, principals, office staff',
        color: '#007a47',
      },
      {
        name: 'Benefits',
        share: 25,
        description: 'Health care and pensions',
        color: '#00a862',
      },
      {
        name: 'Services',
        share: 21,
        description: 'Contracts, utilities, consultants, repairs',
        color: '#4f6b5d',
      },
      {
        name: 'Books and supplies',
        share: 3,
        description: 'Classroom materials and equipment',
        color: '#8aa396',
      },
    ],
  },

  reserves: {
    title: 'Reserves sit just above the legal floor',
    amount: 29_500_000,
    amountLabel: 'just under $30M',
    generalFundSpending: 874_000_000,
    scaleMax: 50_000_000,
    floors: [
      { label: 'state floor', rate: 0.02, labelPosition: 'top' },
      { label: 'board target', rate: 0.03, labelPosition: 'bottom' },
    ],
    note: 'Reserve fell from over $115M in 2025 to just under $30M in spring 2026 (KQED). Floors use $874M in General Fund spending.',
    sourceId: 'kqed-2026-04',
  },

  timeline: [
    {
      when: 'Dec 2025',
      datetime: '2025-12',
      text: 'Board votes for about $102M in cuts; chief financial officer resigns days later',
    },
    {
      when: 'Feb 2026',
      datetime: '2026-02',
      text: 'Board approves 421 layoffs and plans to shrink the central office',
    },
    {
      when: 'Apr 2026',
      datetime: '2026-04',
      text: 'County issues a "going concern" notice, a step toward oversight',
    },
    {
      when: 'Jun 2026',
      datetime: '2026-06',
      text: '$1.2B budget adopted, relying on $30M in cuts not yet named',
    },
    {
      when: 'Sep 2026',
      datetime: '2026-09',
      text: 'County approves the budget on condition of $30M more in cuts',
    },
    {
      when: 'Oct 2026',
      datetime: '2026-10',
      text: 'State review (FCMAT) rates insolvency risk as high',
    },
    {
      when: 'Dec 2026',
      datetime: '2026-12',
      text: 'First Interim report presented; more cuts expected',
      current: true,
    },
  ],

  news: [
    {
      title: 'Oof. More budget cuts loom for Oakland Unified',
      outlet: 'The Oaklandside',
      published: '2026-12-17',
      tag: 'Deficit',
      url: 'https://oaklandside.org/2026/12/17/oakland-school-board-budget-cuts-closures/',
    },
    {
      title:
        'Oakland Unified at high risk of insolvency despite $76M in cuts, state report warns',
      outlet: 'Local News Matters',
      published: '2026-11-05',
      tag: 'Oversight',
      url: 'https://localnewsmatters.org/2026/11/05/oakland-unified-at-high-risk-of-insolvency-despite-76m-in-cuts-state-report-warns/',
    },
    {
      title:
        'Oakland Unified at "high" risk of financial insolvency, independent analysis says',
      outlet: 'KALW',
      published: '2026-11-02',
      tag: 'Oversight',
      url: 'https://www.kalw.org/bay-area-news/2026-11-02/oakland-unified-at-high-risk-of-financial-insolvency-independent-analysis-says',
    },
    {
      title: 'OUSD receives state review of district finances',
      outlet: 'OUSD',
      published: '2026-10-30',
      tag: 'Oversight',
      url: 'https://www.ousd.org/communications-public-affairs/newsroom/news/~board/ousd-news/post/ousd-receives-state-review-of-district-finances-district-outlines-progress-since-january-and-the-work-still-ahead',
    },
    {
      title: "Lukewarm news on Oakland Unified's budget with more cuts ahead",
      outlet: 'KALW',
      published: '2026-09-17',
      tag: 'Deficit',
      url: 'https://www.kalw.org/2026-09-17/lukewarm-news-on-oakland-unifieds-budget-with-more-cuts-ahead',
    },
    {
      title: "OUSD's budget has a projected surplus — if it can cut $30M",
      outlet: 'The Oaklandside',
      published: '2026-06-25',
      tag: 'Deficit',
      url: 'https://oaklandside.org/2026/06/25/deficit-surplus-ousd-passed-a-very-confusing-budget/',
    },
    {
      title: 'OUSD board approves 421 staff layoffs',
      outlet: 'The Oaklandside',
      published: '2026-02-26',
      tag: 'Layoffs',
      url: 'https://oaklandside.org/2026/02/26/ousd-board-approves-421-staff-layoffs/',
    },
  ],

  takeaways: [
    {
      title: 'More cuts are likely this school year.',
      body: 'The county approved the budget only on condition of $30M more in cuts, and the state review says that may not be enough.',
    },
    {
      title: 'Most savings come from staff.',
      body: 'Three-quarters of spending is salaries and benefits, so cuts mean fewer positions. The board approved 421 layoffs in February.',
    },
    {
      title: 'Special education is the biggest single draw.',
      body: "It costs about $176M a year, and over $100M of that comes from the district's flexible money.",
    },
    {
      title: 'Local control is at stake.',
      body: 'OUSD left state oversight in 2025 after two decades. Running out of reserves could bring the county or state back in.',
    },
  ],

  topics: [
    {
      title: 'The deficit',
      summary:
        'Why OUSD spends more than it takes in, and the plan to close the gap',
      href: '#topics',
    },
    {
      title: 'Reserves and oversight',
      summary: 'What happens if the district runs out of money',
      href: '#topics',
    },
    {
      title: 'Layoffs and labor',
      summary: 'Contracts, raises and the 421 positions cut',
      href: '#topics',
    },
    {
      title: 'Special education',
      summary: 'The biggest cost the district covers from flexible money',
      href: '#topics',
    },
    {
      title: 'School consolidation',
      summary: 'Which campuses could merge or close, and the savings',
      href: '#topics',
    },
  ],

  glossary: [
    {
      term: 'General Fund',
      definition: 'The main budget that pays for day-to-day school operations.',
    },
    {
      term: 'Unrestricted funds',
      definition:
        'Money the board can spend on anything. Restricted funds must go to set purposes, like special education grants.',
    },
    {
      term: 'LCFF',
      definition:
        'Local Control Funding Formula: how California funds districts, with extra money for high-need students.',
    },
    {
      term: 'Interim report',
      definition:
        'A mid-year budget check. The First Interim comes in December, the Second in March.',
    },
    {
      term: 'Reserve',
      definition:
        'Savings kept for emergencies. The state requires at least 2% of spending.',
    },
    {
      term: 'FCMAT',
      definition:
        'The state team that reviews district finances and rates insolvency risk.',
    },
  ],

  sources: [
    {
      id: 'oakland-report-2026-06',
      label: 'Oakland Report, Jun 23 2026',
      url: 'https://www.oaklandreport.org/p/union-raises-endanger-oakland-schools',
      covers: 'total budget, General Fund, deficit, LCAP.',
    },
    {
      id: 'kqed-2026-04',
      label: 'KQED, Apr 24 2026',
      url: 'https://www.kqed.org/news/12080861/oakland-unified-has-no-plan-for-fiscal-solvency-top-alameda-county-schools-chief-warns',
      covers: 'reserves, enrollment, going-concern notice.',
    },
    {
      id: 'cline-staffing',
      label: "Understanding OUSD's Budget: Staffing",
      url: 'https://joshcline.substack.com/p/staffing',
      covers: 'spending mix.',
    },
    {
      id: 'cline-special-ed',
      label: "Understanding OUSD's Budget: Special education",
      url: 'https://joshcline.substack.com/p/special-education',
      covers: 'special ed costs.',
    },
    {
      id: 'kalw-2026-09',
      label: 'KALW, Sep 17 2026',
      url: 'https://www.kalw.org/2026-09-17/lukewarm-news-on-oakland-unifieds-budget-with-more-cuts-ahead',
      covers: 'county conditional approval.',
    },
    {
      id: 'ousd-2026-10',
      label: 'OUSD newsroom, Oct 30 2026',
      url: 'https://www.ousd.org/communications-public-affairs/newsroom/news/~board/ousd-news/post/ousd-receives-state-review-of-district-finances-district-outlines-progress-since-january-and-the-work-still-ahead',
      covers: 'FCMAT risk rating.',
    },
  ],

  disclaimer:
    'Independent site, not affiliated with Oakland Unified. Placeholder figures will be replaced with numbers taken directly from district reports, each linked to its page.',
};
