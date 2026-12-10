import FaqAccordion from '@/components/sections/faq-accordion';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
};

export default async function PricingPage() {
  return (
    <>
      <FaqAccordion />
    </>
  );
}
