import React from 'react';
import { Helmet } from 'react-helmet-async';
import { WEBSITES_DATA } from '@/data/websites';
import { SERVICES } from '@/data/services';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { WebsiteTypesGrid } from '@/components/services/websites/WebsiteTypesGrid';
import { WebsiteBeforeAfter } from '@/components/services/websites/WebsiteBeforeAfter';
import { WebsiteBuildJourney } from '@/components/services/websites/WebsiteBuildJourney';
import { WebsiteExamples } from '@/components/services/websites/WebsiteExamples';
import { WebsitePackages } from '@/components/services/websites/WebsitePackages';
import { DeliverablesBento, FaqAccordion } from '@/components/services/ServiceDetailSections';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import webDesignImg from '@/assets/stock/web-design.jpg';
import webCodeImg from '@/assets/stock/web-code.jpg';

const Websites = () => {
  const service = SERVICES.find((s) => s.id === 'websites');
  const faqs = FAQS.filter((f) =>
    ['faq-1', 'faq-2', 'faq-3', 'faq-4', 'faq-5', 'faq-6'].includes(f.id)
  );

  return (
    <>
      <Helmet>
        <title>Websites That Bring You Customers | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="We build fast, beautiful websites made only for your business, so visitors become customers."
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
        image={webDesignImg}
        imageAlt="Designer sketching website wireframes at a desk"
        imageCaption="Plan · Design · Build"
      />

      <WebsiteTypesGrid />
      <DeliverablesBento
        items={service?.deliverables || []}
        eyebrow="What You Get"
        title="All of this comes with your website."
        image={webCodeImg}
        imageAlt="Developer building a custom website in code"
      />
      <WebsiteBeforeAfter />
      <WebsiteBuildJourney />
      <WebsiteExamples />
      <WebsitePackages />
      <FaqAccordion items={faqs} eyebrow="Good to Know" title="Questions? Answered." dark />
      <FreeAuditCTA />
    </>
  );
};

export default Websites;
