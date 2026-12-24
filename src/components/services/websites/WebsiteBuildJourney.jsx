import React from 'react';
import { WEBSITES_DATA } from '@/data/websites';
import { ProcessSteps } from '@/components/services/ServiceDetailSections';
import buildjourneyTeamImg from '@/assets/unique/c-buildjourney-team.jpg';

export function WebsiteBuildJourney() {
  return (
    <ProcessSteps
      steps={WEBSITES_DATA.journey}
      eyebrow="How We Build"
      title="Your website, step by step."
      image={buildjourneyTeamImg}
    />
  );
}
