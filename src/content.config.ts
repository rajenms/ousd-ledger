import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { budgetReportSchema } from './data/budget-schema';

/** One JSON file per board budget report. The file name is the entry id. */
const budget = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/budget' }),
  schema: budgetReportSchema,
});

export const collections = { budget };
