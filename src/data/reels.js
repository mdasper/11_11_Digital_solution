import dataReelsStoryImg from '@/assets/unique/v19-reels-story.jpg';
import dataReelsProductImg from '@/assets/unique/v19-reels-product.jpg';
import dataReelsBehindscenesImg from '@/assets/unique/v19-reels-behind.jpg';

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
      format: '9:16 · Sample',
      poster: dataReelsStoryImg,
      videoUrl: null,
    },
    {
      id: 'reel-2',
      title: 'Show Your Product',
      format: '9:16 · Sample',
      poster: dataReelsProductImg,
      videoUrl: null,
    },
    {
      id: 'reel-3',
      title: 'Behind the Scenes',
      format: '9:16 · Sample',
      poster: dataReelsBehindscenesImg,
      videoUrl: null,
    },
  ],
};
