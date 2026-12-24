import React from 'react';
import { WEBSITES_DATA } from '@/data/websites';
import { ProcessSteps } from '@/components/services/ServiceDetailSections';
import teamMeetingImg from '@/assets/stock/team-meeting.jpg';

export function WebsiteBuildJourney() {
  return (
    <ProcessSteps
      steps={WEBSITES_DATA.journey}
      eyebrow="How We Build"
      title="Your website, step by step."
      dark
      image={teamMeetingImg}
    />
  );
}
