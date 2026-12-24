import craftWeb from '@/assets/crafts/craft-web.jpg';
import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

export const MANIFESTO_DATA = {
  eyebrow: 'WHAT WE BELIEVE',
  fullSentence:
    'We help good businesses look great online, get noticed, and turn visitors into customers.',
  segments: [
    { type: 'text', value: 'We help good businesses' },
    { type: 'pill', image: craftWeb, alt: 'A website being designed' },
    { type: 'text', value: 'look great online, get noticed, and' },
    { type: 'pill', image: craftReels, alt: 'Filming a short video' },
    { type: 'text', value: 'turn visitors into' },
    { type: 'pill', image: craftEditing, alt: 'Editing a video' },
    { type: 'text', value: 'customers.' },
  ],
};
