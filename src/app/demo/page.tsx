import type { Metadata } from 'next';
import DemoConsole from './DemoConsole';

export const metadata: Metadata = {
  title: 'ReviewLens Demo | Sample review audit',
  description:
    'Explore a ReviewLens audit with sample data: defect clusters, Hinglish and Benglish decoding, fake-review checks and return-loss estimates. No login needed.',
};

export default function DemoPage() {
  return <DemoConsole />;
}
