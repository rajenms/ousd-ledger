import { z } from 'astro/zod';

/**
 * Schema for one board budget report (Adopted Budget, First Interim or
 * Second Interim). One JSON file per report lives in src/content/budget/.
 *
 * Every number on the site comes from a `figure`: a value, its unit and the
 * page of the board document it was read from. A figure without a source
 * fails `astro build`.
 */

const MISSING_SOURCE =
  'Every figure needs a source: { document, url, page }. Add the board document, its link and the page the number is on.';

export const sourceSchema = z
  .object(
    {
      /** Document title as it appears on the board packet, e.g. "2026-27 Adopted Budget". */
      document: z
        .string()
        .trim()
        .min(1, 'source.document must name the document'),
      /** Link to the PDF or page the figure was read from. */
      url: z.url({ error: 'source.url must be a full https:// link' }),
      /**
       * Page number in the PDF. Use null only for a web page with no page
       * numbers, so a missing page is always a deliberate choice.
       */
      page: z
        .number({
          error: 'source.page must be a page number, or null for a web page',
        })
        .int()
        .positive()
        .nullable(),
    },
    {
      error: (issue) =>
        issue.input === undefined ? MISSING_SOURCE : undefined,
    },
  )
  .strict();

export type Source = z.infer<typeof sourceSchema>;

/** Shared fields of every figure, whatever its value. */
const figureFields = {
  source: sourceSchema,
  /**
   * True when the value was worked out from other numbers (for example a
   * percentage) rather than read straight off the page.
   */
  computed: z.boolean().default(false),
  /** Anything a reader or checker should know about this number. */
  note: z.string().trim().min(1).optional(),
};

/** A dollar amount in whole dollars. Negative values are allowed (deficits). */
export const moneySchema = z
  .object({
    value: z.number().int('Dollar figures are whole dollars'),
    unit: z.literal('usd'),
    ...figureFields,
  })
  .strict();

/** A percentage, written as a number of percent (2.5 means 2.5%). */
export const percentSchema = z
  .object({
    value: z.number().min(0).max(100),
    unit: z.literal('percent'),
    ...figureFields,
  })
  .strict();

/** A figure whose value is one word from a fixed list, such as a rating. */
const ratingSchema = <T extends readonly [string, ...string[]]>(values: T) =>
  z
    .object({
      value: z.enum(values),
      unit: z.literal('rating'),
      ...figureFields,
    })
    .strict();

export const REPORT_TYPES = [
  'adopted',
  'first-interim',
  'second-interim',
] as const;

export const REPORT_STATUSES = ['example', 'draft', 'checked'] as const;

/** Interim certification the board files with the county. */
export const CERTIFICATIONS = ['positive', 'qualified', 'negative'] as const;

/** FCMAT Fiscal Health Risk Analysis rating. */
export const RISK_RATINGS = ['low', 'moderate', 'high'] as const;

/** A dollar figure for the General Fund, and optionally for all funds. */
const fundTotalsSchema = z
  .object({
    generalFund: moneySchema,
    allFunds: moneySchema.optional(),
  })
  .strict();

export const spendingCategorySchema = z
  .object({
    /** Site category name, e.g. "Salaries". The mapping from OUSD's object codes is in the methodology notes. */
    category: z.string().trim().min(1),
    amount: moneySchema,
  })
  .strict();

export const budgetReportSchema = z
  .object({
    reportType: z.enum(REPORT_TYPES),
    /** School year the report covers, e.g. "2026-27". */
    fiscalYear: z
      .string()
      .regex(/^\d{4}-\d{2}$/, 'fiscalYear looks like "2026-27"'),
    /** Date of the board meeting where the report was presented, YYYY-MM-DD. */
    boardMeetingDate: z.iso
      .date('boardMeetingDate must be YYYY-MM-DD')
      .transform((d) => new Date(`${d}T00:00:00Z`)),
    /**
     * example: made-up figures that show the file format; never displayed.
     * draft: entered but not yet checked against the PDF.
     * checked: a person compared every figure with its page.
     */
    status: z.enum(REPORT_STATUSES),

    expenditures: fundTotalsSchema,
    revenue: fundTotalsSchema,
    /** Revenue minus expenditures for the year. Negative means deficit spending. */
    projectedDeficit: moneySchema,

    reserve: z
      .object({
        /** Unrestricted reserve for economic uncertainties, whole dollars. */
        amount: moneySchema,
        /** Reserve as a share of General Fund expenditures. */
        percentOfExpenditures: percentSchema,
        /** Legal minimum the district must hold, as a share of expenditures. */
        requiredMinimum: percentSchema,
      })
      .strict(),

    /** Interim reports carry a certification; adopted budgets do not. */
    certification: ratingSchema(CERTIFICATIONS).optional(),
    /** Latest FCMAT risk rating known when the report was presented, if any. */
    fiscalRiskRating: ratingSchema(RISK_RATINGS).optional(),

    /** General Fund spending split into the site's categories. */
    spendingByCategory: z
      .array(spendingCategorySchema)
      .min(1, 'spendingByCategory needs at least one category'),
  })
  .strict()
  .superRefine((report, ctx) => {
    if (report.reportType !== 'adopted' && !report.certification) {
      ctx.addIssue({
        code: 'custom',
        path: ['certification'],
        message: `A ${report.reportType} report needs a certification (positive, qualified or negative).`,
      });
    }

    const names = report.spendingByCategory.map((c) => c.category);
    const dupes = names.filter((n, i) => names.indexOf(n) !== i);
    if (dupes.length > 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['spendingByCategory'],
        message: `Duplicate spending categories: ${[...new Set(dupes)].join(', ')}`,
      });
    }
  });

export type BudgetReport = z.infer<typeof budgetReportSchema>;
export type ReportType = (typeof REPORT_TYPES)[number];
