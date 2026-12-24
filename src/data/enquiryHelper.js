import { PRICING_PACKAGES } from '@/data/packages';
import { PROJECTS } from '@/data/projects';

export const HELPER_QUESTIONS = [
  {
    id: 'businessType',
    question: 'What kind of business do you run?',
    options: [
      { value: 'healthcare', label: 'Hospital / Clinic' },
      { value: 'export', label: 'Export / Manufacturing' },
      { value: 'apparel', label: 'Clothing / Retail' },
      { value: 'media', label: 'Media / Creative Work' },
      { value: 'other', label: 'Other Business' },
    ],
  },
  {
    id: 'onlinePresence',
    question: 'How do people find you online today?',
    options: [
      { value: 'none', label: 'No website yet' },
      { value: 'outdated', label: 'I have an old website' },
      { value: 'social', label: 'Only on social media' },
      { value: 'active', label: 'I have a website, I want more customers' },
    ],
  },
  {
    id: 'mainGoal',
    question: 'What do you want most right now?',
    options: [
      { value: 'website', label: 'A new or better website' },
      { value: 'leads', label: 'More enquiries and customers' },
      { value: 'reels', label: 'Grow with reels and short videos' },
      { value: 'editing', label: 'Edit videos I already have' },
    ],
  },
  {
    id: 'timeline',
    question: 'When do you want it ready?',
    options: [
      { value: 'urgent', label: 'Within 2 weeks' },
      { value: 'month', label: '2–4 weeks' },
      { value: 'flexible', label: '1–2 months, no rush' },
    ],
  },
  {
    id: 'budget',
    question: 'What budget feels right?',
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
        reason: 'This fits your goal and your budget.',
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
        reason: 'Works with your website to bring real enquiries.',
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
        reason: 'Made for regular reels in phone size (9:16).',
        id: reelPkg.id,
      });
    }
  }

  if (mainGoal === 'editing') {
    recs.push({
      title: 'Custom Video Editing',
      price: 'Price on request',
      reason: 'Editing and beautiful colour, made for your footage.',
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
