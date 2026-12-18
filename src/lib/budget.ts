import { getCollection, type CollectionEntry } from 'astro:content';
import { REPORT_TYPES } from '../data/budget-schema';

export type BudgetReportEntry = CollectionEntry<'budget'>;

/**
 * Newest first: by board meeting date, then by report order within a year
 * (second interim after first interim after adopted) if two share a date.
 */
export function compareReports(
  a: BudgetReportEntry,
  b: BudgetReportEntry,
): number {
  const byDate =
    b.data.boardMeetingDate.getTime() - a.data.boardMeetingDate.getTime();
  if (byDate !== 0) return byDate;
  return (
    REPORT_TYPES.indexOf(b.data.reportType) -
    REPORT_TYPES.indexOf(a.data.reportType)
  );
}

/**
 * Every real budget report, newest first. Files with status "example" only
 * document the format and are left out.
 */
export async function getReports(): Promise<BudgetReportEntry[]> {
  const reports = await getCollection(
    'budget',
    (entry) => entry.data.status !== 'example',
  );
  return reports.sort(compareReports);
}

/** The newest report by board meeting date. Throws if there are none. */
export async function getCurrentReport(): Promise<BudgetReportEntry> {
  const [current] = await getReports();
  if (!current) {
    throw new Error(
      'No budget reports found. Add a JSON file to src/content/budget/.',
    );
  }
  return current;
}
