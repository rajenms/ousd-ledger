/**
 * Shapes for everything the home page renders. Components only read these
 * types, so a later task can swap the placeholder object for real data
 * (content collections, RSS) without touching markup.
 */

/** A citation shown in the footer. Figures point at one by `id`. */
export interface Source {
  id: string;
  label: string;
  url: string;
  /** What this source backs up, e.g. "reserves, enrollment". */
  covers: string;
}

/** A dollar amount, in whole dollars. */
export interface MoneyFigure {
  kind: 'money';
  amount: number;
}

/** A figure that is a word or rating rather than a number. */
export interface TextFigure {
  kind: 'text';
  text: string;
}

export interface HeadlineFigure {
  value: MoneyFigure | TextFigure;
  label: string;
  note: string;
  sourceId?: string;
}

export interface Headline {
  /** ISO date the figures were last checked. */
  updatedOn: string;
  basis: string;
  title: string;
  summary: string;
  figures: HeadlineFigure[];
}

export interface SpendingCategory {
  name: string;
  /** Share of the total, in percent. Shares should sum to 100. */
  share: number;
  description: string;
  /** Bar fill color. White text sits on it, so keep it dark enough. */
  color: string;
}

export interface SpendingMix {
  fiscalYear: string;
  fund: string;
  /** Full-time positions paid from this fund. */
  positions: number;
  /** Categories counted as "paying people" in the section heading. */
  peopleCategories: string[];
  categories: SpendingCategory[];
  sourceId?: string;
}

export interface ReserveFloor {
  label: string;
  /** Share of General Fund spending, as a fraction (0.02 = 2%). */
  rate: number;
  /** Where the marker label sits relative to the bar. */
  labelPosition: 'top' | 'bottom';
}

export interface Reserves {
  /** Section heading, e.g. "Reserves sit just above the legal floor". */
  title: string;
  /** Unrestricted reserve, whole dollars. */
  amount: number;
  /** Human wording for the reserve figure, e.g. "just under $30M". */
  amountLabel: string;
  /** General Fund spending the floors are measured against, whole dollars. */
  generalFundSpending: number;
  /** Right edge of the gauge, whole dollars. */
  scaleMax: number;
  floors: ReserveFloor[];
  note: string;
  sourceId?: string;
}

export interface TimelineEvent {
  /** Display date, e.g. "Dec 2025". */
  when: string;
  /** Machine-readable date for <time>, e.g. "2025-12". */
  datetime: string;
  text: string;
  /** Marks the latest, still-unfolding event. */
  current?: boolean;
}

export interface NewsItem {
  title: string;
  outlet: string;
  /** ISO date. */
  published: string;
  tag: string;
  url: string;
}

export interface Takeaway {
  title: string;
  body: string;
}

export interface Topic {
  title: string;
  summary: string;
  href: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface HomePageData {
  siteName: string;
  headline: Headline;
  spending: SpendingMix;
  reserves: Reserves;
  timeline: TimelineEvent[];
  news: NewsItem[];
  takeaways: Takeaway[];
  topics: Topic[];
  glossary: GlossaryTerm[];
  sources: Source[];
  disclaimer: string;
}
