import React from 'react';
import { Helmet } from 'react-helmet-async';
import { WEBSITES_DATA } from '@/data/websites';
import { PageHero } from '@/components/layout/PageHero';
import { WebsiteTypesGrid } from '@/components/services/websites/WebsiteTypesGrid';
import { WebsiteBeforeAfter } from '@/components/services/websites/WebsiteBeforeAfter';
import { WebsiteBuildJourney } from '@/components/services/websites/WebsiteBuildJourney';
import { WebsiteExamples } from '@/components/services/websites/WebsiteExamples';
import { WebsitePackages } from '@/components/services/websites/WebsitePackages';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

const Websites = () => {
  return (
    <>
      <Helmet>
        <title>Website Development | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Custom React, Vite, and Tailwind CSS websites built for clarity, mobile responsiveness, and conversion."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Website Development' },
        ]}
        eyebrow={WEBSITES_DATA.hero.eyebrow}
        title={WEBSITES_DATA.hero.title}
        intro={WEBSITES_DATA.hero.intro}
        shape="ribbon"
      />

      <WebsiteTypesGrid />
      <WebsiteBeforeAfter />
      <WebsiteBuildJourney />
      <WebsiteExamples />
      <WebsitePackages />
      <FreeAuditCTA />
    </>
  );
};

export default Websites;
