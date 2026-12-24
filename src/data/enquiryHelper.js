import { PRICING_PACKAGES } from '@/data/packages';
import { PROJECTS } from '@/data/projects';

export const HELPER_QUESTIONS = [
  {
    id: 'businessType',
    question: 'What type of business do you run?',
    options: [
      { value: 'healthcare', label: 'Healthcare / Clinic' },
      { value: 'export', label: 'Export / Manufacturing' },
      { value: 'apparel', label: 'Apparel / Retail' },
      { value: 'media', label: 'Media / Creative Studio' },
      { value: 'other', label: 'Other Business' },
    ],
  },
  {
    id: 'onlinePresence',
    question: 'What is your current online presence?',
    options: [
      { value: 'none', label: 'No website yet' },
      { value: 'outdated', label: 'Outdated website' },
      { value: 'social', label: 'Social media only' },
      { value: 'active', label: 'Active website, need growth' },
    ],
  },
  {
    id: 'mainGoal',
    question: 'What is your main goal right now?',
    options: [
      { value: 'website', label: 'Launch or redesign a website' },
      { value: 'leads', label: 'Get more enquiries & leads' },
      { value: 'reels', label: 'Grow with short-form reels' },
      { value: 'editing', label: 'Edit existing video footage' },
    ],
  },
  {
    id: 'timeline',
    question: 'What is your target timeline?',
    options: [
      { value: 'urgent', label: 'Within 2 weeks' },
      { value: 'month', label: '2–4 weeks' },
      { value: 'flexible', label: '1–2 months / Flexible' },
    ],
  },
  {
    id: 'budget',
    question: 'What budget range fits best?',
    options: [
      { value: 'under-10k', label: 'Under ₹10,000' },
      { value: '10k-25k', label: '₹10,000 – ₹25,000' },
      { value: '25k-plus', label: '₹25,000+' },
    ],
  },
];

export function getRecommendations(answers) {
  const recs = [];
  const { mainGoal, budget, businessType } = answers;

  if (mainGoal === 'website' || answers.onlinePresence === 'none') {
    const pkg =
      budget === 'under-10k'
        ? PRICING_PACKAGES.websites[0]
        : budget === '25k-plus'
          ? PRICING_PACKAGES.websites[2]
          : PRICING_PACKAGES.websites[1];
    if (pkg) {
      recs.push({
        title: pkg.name,
        price: `₹${pkg.priceINR.toLocaleString('en-IN')}`,
        reason: 'Matches your website goal and selected budget range.',
        id: pkg.id,
      });
    }
  }

  if (mainGoal === 'leads' || mainGoal === 'website') {
    const mkt = PRICING_PACKAGES.marketing?.[0];
    if (mkt && recs.length < 2) {
      recs.push({
        title: mkt.name,
        price: `₹${mkt.priceINR.toLocaleString('en-IN')}`,
        reason: 'Pairs with your site to bring targeted enquiries.',
        id: mkt.id,
      });
    }
  }

  if (mainGoal === 'reels') {
    const reelPkg =
      budget === 'under-10k' ? PRICING_PACKAGES.reels[0] : PRICING_PACKAGES.reels[1];
    if (reelPkg) {
      recs.push({
        title: reelPkg.name,
        price: `₹${reelPkg.priceINR.toLocaleString('en-IN')}`,
        reason: 'Built for consistent 9:16 vertical short-form content.',
        id: reelPkg.id,
      });
    }
  }

  if (mainGoal === 'editing') {
    recs.push({
      title: 'Custom Video Editing',
      price: 'Custom Quote',
      reason: 'Tailored post-production and DaVinci colour grading for your footage.',
      id: 'editing',
    });
  }

  const industryMap = {
    healthcare: 'Healthcare',
    export: 'Export',
    apparel: 'Apparel',
    media: 'Video',
  };
  const matchKey = industryMap[businessType];
  const matchedProject = matchKey
    ? PROJECTS.find((p) => p.industry?.toLowerCase().includes(matchKey.toLowerCase()))
    : null;

  return {
    recommendations: recs.slice(0, 2),
    matchedProject,
  };
}
