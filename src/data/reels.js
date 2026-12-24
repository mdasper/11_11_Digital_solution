import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftMarketing from '@/assets/crafts/craft-marketing.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

export const REELS_DATA = {
  hero: {
    eyebrow: 'Reels Production',
    title: 'Short-form video built to hold attention.',
    intro:
      'From scripting and on-location filming to kinetic captions and sound design, we produce 9:16 vertical reels tailored for your brand.',
  },
  samples: [
    {
      id: 'reel-1',
      title: 'Brand Story Hook',
      format: '9:16 Vertical · Sample',
      poster: craftReels,
      videoUrl: null,
    },
    {
      id: 'reel-2',
      title: 'Product Showcase',
      format: '9:16 Vertical · Sample',
      poster: craftMarketing,
      videoUrl: null,
    },
    {
      id: 'reel-3',
      title: 'Behind The Craft',
      format: '9:16 Vertical · Sample',
      poster: craftEditing,
      videoUrl: null,
    },
  ],
};
