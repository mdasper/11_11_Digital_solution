import craftWeb from '@/assets/crafts/craft-web.jpg';
import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

export const MANIFESTO_DATA = {
  eyebrow: 'THE 11 11 MANIFESTO',
  fullSentence:
    'We build custom websites, focused campaigns, and sharp reels that make people stop, look, and remember your brand.',
  segments: [
    { type: 'text', value: 'We build' },
    { type: 'pill', image: craftWeb, alt: 'Web architecture' },
    { type: 'text', value: 'custom websites, focused campaigns, and' },
    { type: 'pill', image: craftReels, alt: 'Reels production' },
    { type: 'text', value: 'sharp reels that make people stop, look, and' },
    { type: 'pill', image: craftEditing, alt: 'Cinema editing' },
    { type: 'text', value: 'remember your brand.' },
  ],
};
