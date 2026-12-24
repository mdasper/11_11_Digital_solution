import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftMarketing from '@/assets/crafts/craft-marketing.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

export const REELS_DATA = {
  hero: {
    eyebrow: 'Reels Production',
    title: 'Short videos people actually watch.',
    intro:
      'We write it, film it and edit it. Strong first seconds, clear captions and clean sound, made in phone size (9:16) for your brand.',
  },
  samples: [
    {
      id: 'reel-1',
      title: 'Tell Your Story',
      format: '9:16 Vertical · Sample',
      poster: craftReels,
      videoUrl: null,
    },
    {
      id: 'reel-2',
      title: 'Show Your Product',
      format: '9:16 Vertical · Sample',
      poster: craftMarketing,
      videoUrl: null,
    },
    {
      id: 'reel-3',
      title: 'Behind the Scenes',
      format: '9:16 Vertical · Sample',
      poster: craftEditing,
      videoUrl: null,
    },
  ],
};
