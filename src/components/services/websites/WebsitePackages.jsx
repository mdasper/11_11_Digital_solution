import React from 'react';
import { PRICING_PACKAGES } from '@/data/packages';
import { PackageCards } from '@/components/services/ServiceDetailSections';

export function WebsitePackages() {
  return (
    <PackageCards
      packages={PRICING_PACKAGES.websites || []}
      eyebrow="Simple Pricing"
      title="Website prices, clear and simple."
      popularLabel="Most Popular"
    />
  );
}
