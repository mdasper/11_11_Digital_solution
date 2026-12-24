import dataManifestoWebImg from '@/assets/unique/c-data-manifesto-web.jpg';
import dataManifestoReelsImg from '@/assets/unique/c-data-manifesto-reels.jpg';
import dataManifestoEditingImg from '@/assets/unique/c-data-manifesto-editing.jpg';

export const MANIFESTO_DATA = {
  eyebrow: 'WHAT WE BELIEVE',
  fullSentence:
    'We help good businesses look great online, get noticed, and turn visitors into customers.',
  segments: [
    { type: 'text', value: 'We help good businesses' },
    { type: 'pill', image: dataManifestoWebImg, alt: 'A website being designed' },
    { type: 'text', value: 'look great online, get noticed, and' },
    { type: 'pill', image: dataManifestoReelsImg, alt: 'Filming a short video' },
    { type: 'text', value: 'turn visitors into' },
    { type: 'pill', image: dataManifestoEditingImg, alt: 'Editing a video' },
    { type: 'text', value: 'customers.' },
  ],
};
