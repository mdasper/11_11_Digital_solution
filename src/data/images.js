import stratImg from '@/assets/manifesto/strategy.svg';
import designImg from '@/assets/manifesto/design.svg';
import prodImg from '@/assets/manifesto/production.svg';
import jbImg from '@/assets/projects/jb-healthcare-cover.png';
import highlandImg from '@/assets/projects/highland-origin-cover.png';
import fazilImg from '@/assets/projects/fazil-garments-cover.png';
import snapitImg from '@/assets/projects/snapit-studio-cover.png';
/**
 * Editorial Visual Assets (Local SVGs + Fallbacks)
 */
export const IMAGES = {
    hero: {
        darkWorkspace: jbImg,
        alt: 'Dark minimalist creative workspace with laptop and ambient teal backlight',
    },
    manifesto: [
        {
            url: stratImg,
            alt: 'Creative digital agency team collaborating on strategy',
            rotate: '-3deg',
        },
        {
            url: designImg,
            alt: 'UI designer sketching wireframes on tablet',
            rotate: '4deg',
        },
        {
            url: prodImg,
            alt: 'Creator filming high-definition video on gimbal rig',
            rotate: '-2deg',
        },
    ],
    services: {
        websites: jbImg,
        marketing: highlandImg,
        reels: fazilImg,
        editing: snapitImg,
    },
    auditCta: {
        url: jbImg,
        alt: 'High-end studio monitor showing custom web analytics mockup',
    },
    founder: {
        url: stratImg,
        alt: 'Mohamed Asper, Founder of 11 11 Digital Solutions',
    },
};
