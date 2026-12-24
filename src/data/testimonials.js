import av1 from '@/assets/avatars/avatar-1.svg';
import jbLogo from '@/assets/projects/client-jb-healthcare.png';
import highlandLogo from '@/assets/projects/client-highland-origin.png';
import fazilLogo from '@/assets/projects/client-fazil-garments.png';
import snapitLogo from '@/assets/projects/client-snapit-studio.png';
import alfathLogo from '@/assets/projects/client-alfath-online-academy.png';

/**
 * Client stories for all five clients.
 * Only JB Healthcare is a verified review. The other four are honest
 * placeholders: company + industry with clearly labelled sample wording,
 * shown as "Review coming soon" until a real review arrives.
 */
export const TESTIMONIALS = [
    {
        id: 'test-1',
        serviceTag: 'WEBSITE DEVELOPMENT',
        name: 'Suganya Sailesh',
        role: 'Co-founder',
        company: 'JB Healthcare',
        industry: 'Hospital & Healthcare',
        shortQuote: 'His commitment, dedication and attention to detail made a huge difference. He coordinated the process smoothly, stayed patient through delays, and delivered a hospital website that turned out beautifully.',
        quote: 'We had a truly wonderful experience working with him on our hospital website. To be honest, we were not always prompt in providing the required documents, content and other details. But he was incredibly patient throughout the process. He followed up consistently, guided us at every step and kept pushing us in the right direction to ensure that everything was completed on time. His commitment, dedication and attention to detail made a huge difference. He took care of everything we needed, coordinated the process so smoothly and delivered a website that turned out beautifully. What impressed us most was his patience, professionalism and determination to get things done right. Even when delays happened from our side, he never lost focus and made sure the project moved forward. The overall experience was excellent, and we are genuinely happy with the final outcome. I would wholeheartedly recommend him to anyone looking for a reliable, patient and dedicated website development professional. Thank you for making our hospital website such a great experience!',
        rating: 5,
        avatar: av1,
        clientImage: jbLogo,
        isPlaceholder: false,
    },
    {
        id: 'test-2',
        serviceTag: 'WEBSITE DESIGN',
        name: 'Highland Origin',
        role: 'Specialty Coffee Export',
        company: 'Highland Origin',
        industry: 'Specialty Coffee Export',
        shortQuote: 'Sample wording only — a verified review from Highland Origin will appear here soon.',
        quote: 'Sample wording only — a verified review from Highland Origin will appear here soon.',
        rating: 0,
        avatar: null,
        clientImage: highlandLogo,
        isPlaceholder: true,
    },
    {
        id: 'test-3',
        serviceTag: 'EXPORT WEBSITE',
        name: 'Fazil Garments',
        role: 'Garments & Apparel Manufacturing',
        company: 'Fazil Garments',
        industry: 'Garments & Apparel Manufacturing',
        shortQuote: 'Sample wording only — a verified review from Fazil Garments will appear here soon.',
        quote: 'Sample wording only — a verified review from Fazil Garments will appear here soon.',
        rating: 0,
        avatar: null,
        clientImage: fazilLogo,
        isPlaceholder: true,
    },
    {
        id: 'test-4',
        serviceTag: 'WEBSITE & VIDEO',
        name: 'SNAPIT Studio',
        role: 'Video Production & Photography',
        company: 'SNAPIT Studio',
        industry: 'Video Production & Photography',
        shortQuote: 'Sample wording only — a verified review from SNAPIT Studio will appear here soon.',
        quote: 'Sample wording only — a verified review from SNAPIT Studio will appear here soon.',
        rating: 0,
        avatar: null,
        clientImage: snapitLogo,
        isPlaceholder: true,
    },
    {
        id: 'test-5',
        serviceTag: 'WEBSITE DEVELOPMENT',
        name: 'Alfath Online Academy',
        role: 'Education & Online Tutoring',
        company: 'Alfath Online Academy',
        industry: 'Education & Online Tutoring',
        shortQuote: 'Sample wording only — a verified review from Alfath Online Academy will appear here soon.',
        quote: 'Sample wording only — a verified review from Alfath Online Academy will appear here soon.',
        rating: 0,
        avatar: null,
        clientImage: alfathLogo,
        isPlaceholder: true,
    },
];
