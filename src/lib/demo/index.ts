import type { AnalyzedProductSummary } from '@/app/actions';
import sample from './sampleAnalyses.json';

/**
 * Sample audits for the public /demo page and the dashboard's
 * "preview with demo data" link.
 *
 * The products and reviews are invented. They were run through the real
 * analysis pipeline by scripts/generate-demo-data.ts (with the Gemini call
 * replaced by a fixed answer), so the scores, fake-review flags and loss
 * estimates come from the same code a live audit uses.
 */
export const SAMPLE_ANALYSES = sample as unknown as AnalyzedProductSummary[];
