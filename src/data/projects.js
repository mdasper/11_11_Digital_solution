import jbMockup from '@/assets/projects/jb-healthcare-cover.png';
import highlandMockup from '@/assets/projects/highland-origin-cover.png';
import fazilMockup from '@/assets/projects/fazil-garments-cover.png';
import snapitMockup from '@/assets/projects/snapit-studio-cover.png';
import jbDetail from '@/assets/projects/jb-healthcare-detail.svg';
import highlandDetail from '@/assets/projects/highland-origin-detail.svg';
import fazilDetail from '@/assets/projects/fazil-garments-detail.svg';
import snapitDetail from '@/assets/projects/snapit-studio-detail.svg';
import jbLogo from '@/assets/projects/client-jb-healthcare.png';
import highlandLogo from '@/assets/projects/client-highland-origin.png';
import fazilLogo from '@/assets/projects/client-fazil-garments.png';
import snapitLogo from '@/assets/projects/client-snapit-studio.png';
import alfathMockup from '@/assets/projects/alfath-online-academy.png';
import alfathDetail from '@/assets/projects/alfath-online-academy-detail.png';
import alfathLogo from '@/assets/projects/client-alfath-online-academy.png';

export const PROJECTS = [
    {
        id: 'alfath-online-academy',
        slug: 'alfath-online-academy',
        title: 'Alfath Online Academy',
        client: 'Alfath Online Academy',
        clientLogo: alfathLogo,
        category: 'Websites',
        industry: 'Education & Online Tutoring',
        tagline: 'One-to-one online tuition for Classes 4–12, made easy for parents to join',
        result: 'One-to-One Live Classes for Classes 4–12',
        verified: false,
        description: 'A clear, friendly website for an online tutoring academy, so parents can understand the classes and book a free demo in minutes.',
        pullQuote: 'Personalised online tuition that actually works — one child, one tutor, full attention.',
        challenge: 'Parents needed to quickly understand which boards and subjects are taught, how one-to-one classes work, and how to book a free demo class.',
        solution: 'We built a clear website that shows boards, subjects and weekly tests up front, with a simple free-demo booking path for parents.',
        deliverables: ['Custom Design', 'Free Demo Booking', 'Boards & Subjects Pages', 'Works on Every Phone'],
        stats: [
            { label: 'Classes', value: '4–12' },
            { label: 'Boards', value: '4' },
            { label: 'Subjects', value: '12' },
        ],
        technologies: ['React 18', 'Tailwind CSS', 'Vite', 'Demo Booking', 'WhatsApp Enquiry'],
        architectureNotes: [
            { title: 'Boards, Shown Clearly', desc: 'CBSE, State Board, ICSE and IGCSE pages parents can compare in seconds.' },
            { title: 'Book a Free Demo', desc: 'A short, simple enquiry path so parents can start with a free one-to-one class.' },
            { title: 'Progress Parents Can See', desc: 'Weekly tests and parent-friendly reports explained in plain words.' },
        ],
        liveUrl: 'https://www.alfathonlinetutorings.in/',
        year: '2026',
        deviceType: 'laptop',
        mockupImage: alfathMockup,
        featuredImage: alfathMockup,
        galleryImages: [alfathMockup, alfathDetail, jbMockup],
        accentColor: '#123A75',
    },
    {
        id: 'jb-healthcare',
        slug: 'jb-healthcare',
        title: 'JB Healthcare',
        client: 'JB Healthcare Sivakasi',
        clientLogo: jbLogo,
        category: 'Websites',
        industry: 'Hospital & Healthcare',
        tagline: 'A modern hospital website with easy appointment booking and doctor profiles',
        result: '3.4x Growth in Patient Bookings',
        verified: false,
        description: 'A warm, very fast website that helps patients trust the hospital from the first second.',
        pullQuote: '"Our digital presence finally reflects the world-class medical standards our surgical and diagnostic teams uphold daily."',
        challenge: 'The hospital needed a website patients of every age could trust and use easily, with simple appointment booking, one-tap emergency calling and clear department pages.',
        solution: 'We built a fast, easy-to-use website with clear department lists, one-tap emergency calling and simple doctor appointment booking.',
        deliverables: ['Custom Design', 'Works on Every Phone', 'Appointment Booking', 'Fast and Google-Ready'],
        stats: [
            { label: 'Avg. Page Load', value: '0.8s' },
            { label: 'Inquiry Growth', value: '+340%' },
            { label: 'Mobile Usability', value: '100%' },
        ],
        technologies: ['React 18', 'Tailwind CSS', 'Vite', 'Lucide Icons', 'Emergency Hotlines', 'WCAG AA Accessible'],
        architectureNotes: [
            {
                title: 'Booking Without Waiting',
                desc: 'Patients pick a time slot in seconds, with no slow loading, even in an emergency.',
            },
            {
                title: 'Opens in Under a Second',
                desc: 'The page appears in 0.8 seconds, even on a normal 4G connection.',
            },
            {
                title: 'Easy for Everyone',
                desc: 'Big, clear text and large buttons, made for elders and phone users.',
            },
        ],
        liveUrl: 'https://www.jbhealthcaresivakasi.in/',
        year: '2026',
        deviceType: 'laptop',
        mockupImage: jbMockup,
        featuredImage: jbMockup,
        galleryImages: [jbMockup, jbDetail, highlandMockup],
        accentColor: '#146C7E',
    },
    {
        id: 'highland-origin',
        slug: 'highland-origin',
        title: 'Highland Origin',
        client: 'Highland Origin Coffee Co.',
        clientLogo: highlandLogo,
        category: 'Websites',
        industry: 'Specialty Coffee Export',
        tagline: 'A rich, story-led website for a specialty coffee exporter',
        result: '12 Countries Active Export Pipeline',
        verified: false,
        description: 'A journey through green highland estates, made for coffee buyers around the world.',
        pullQuote: '"11 11 translated our soil, altitude, and artisanal heritage into a digital flagship that closed deals in Berlin and Tokyo."',
        challenge: 'Highland Origin needed a website that showed where their coffee grows, how high, and why it is special, for careful buyers in Europe and Asia.',
        solution: 'We designed a magazine-style website with gentle movement, cards about each coffee, taste scores and a simple way to ask for samples.',
        deliverables: ['Magazine-Style Design', 'Wholesale Enquiry Pages', 'Interactive Taste Chart', 'Storytelling as You Scroll'],
        stats: [
            { label: 'Export RFQ Growth', value: '+180%' },
            { label: 'Avg. Time on Site', value: '3m 42s' },
            { label: 'Global Importers', value: '12 Nations' },
        ],
        technologies: ['React 18', 'GSAP 3', 'ScrollTrigger', 'Tailwind CSS', 'Sensory Flavor Wheel', 'B2B Wholesale Portal'],
        architectureNotes: [
            {
                title: 'A Story as You Scroll',
                desc: 'Estate photos reveal the height, rainfall and harvest times, step by step.',
            },
            {
                title: 'Taste, Shown Visually',
                desc: 'Simple charts show each coffee’s scores, flavours and roast character.',
            },
            {
                title: 'Enquiries on WhatsApp',
                desc: 'Ready-made wholesale messages connect buyers straight to the founders.',
            },
        ],
        liveUrl: 'https://www.highlandorigin.in/',
        year: '2026',
        deviceType: 'laptop',
        mockupImage: highlandMockup,
        featuredImage: highlandMockup,
        galleryImages: [highlandMockup, highlandDetail, jbMockup],
        accentColor: '#1D3550',
    },
    {
        id: 'fazil-garments',
        slug: 'fazil-garments',
        title: 'Fazil Garments',
        client: 'Fazil Garments Exports',
        clientLogo: fazilLogo,
        category: 'Websites',
        industry: 'Garments & Apparel Manufacturing',
        tagline: 'A clear export website and factory tour for a clothing manufacturer',
        result: '+42% Increase in Global Tech-Pack Orders',
        verified: false,
        description: 'A precise showcase connecting Indian textile craft with retail brands worldwide.',
        pullQuote: '"International fashion buyers now tour our automated facility, verify audit credentials, and submit tech packs directly."',
        challenge: 'They were sending slow PDF catalogues. They needed a website where buyers could see product details, check certificates and send enquiries easily.',
        solution: 'We created a clean, professional export website with fabric details, sustainability certificates and an easy enquiry form.',
        deliverables: ['Export Website', 'Easy Enquiry Form', 'Virtual Factory Tour', 'Certificate Pages'],
        stats: [
            { label: 'RFQ Inquiries', value: '+42%' },
            { label: 'Virtual Factory Visits', value: '15,000+' },
            { label: 'Buyer Trust Rating', value: '4.8 / 5' },
        ],
        technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Interactive Tech-Pack', 'SEDEX & GOTS Compliant', 'Export CRM'],
        architectureNotes: [
            {
                title: 'Fabric Details, Instantly',
                desc: 'Buyers abroad can check fabric weight, yarn and finish in seconds.',
            },
            {
                title: 'Certificates You Can Check',
                desc: 'SEDEX, GOTS and OEKO-TEX certificates, open for anyone to verify.',
            },
            {
                title: 'Enquiries Without the Mess',
                desc: 'A simple form sends every enquiry straight to the management team.',
            },
        ],
        liveUrl: 'https://www.fazilgarments.in/',
        year: '2026',
        deviceType: 'laptop',
        mockupImage: fazilMockup,
        featuredImage: fazilMockup,
        galleryImages: [fazilMockup, fazilDetail, snapitMockup],
        accentColor: '#1D3550',
    },
    {
        id: 'snapit-studio',
        slug: 'snapit-studio',
        title: 'SNAPIT Studio',
        client: 'SNAPIT Studio Creative',
        clientLogo: snapitLogo,
        category: 'Video',
        industry: 'Video Production & Photography',
        tagline: 'A bold portfolio website with smooth video players',
        result: '2.5M+ Collective Reel Views Generated',
        verified: false,
        description: 'A dark, cinematic showcase for high-end ads and music videos.',
        pullQuote: '"Every client who visits our portfolio signs on the spot because the motion design feels as cinematic as our films."',
        challenge: 'Showing hours of cinematic 4K video without making the page slow, heavy or hard to use on phones.',
        solution: 'We built smart video players that load only when needed, with sound visuals, smooth transitions and a true cinema feel.',
        deliverables: ['Cinematic Portfolio Design', 'Fast 4K Video Loading', 'Sound Visual Player', 'Reels Grid for Phones'],
        stats: [
            { label: 'Video Impressions', value: '2.5M+' },
            { label: 'Booking Conversion', value: '38%' },
            { label: 'Mobile Performance', value: '98/100' },
        ],
        technologies: ['React 18', 'GSAP 3', 'Lenis Smooth Scroll', 'Cinema 4K Showreel', 'Custom Audio Visualizer', 'Viral Reel Funnels'],
        architectureNotes: [
            {
                title: 'Videos Load Only When Needed',
                desc: 'Smart loading saves 80% of mobile data when the page first opens.',
            },
            {
                title: 'Sound You Can See',
                desc: 'Animated bars move in time with the music and mood.',
            },
            {
                title: 'A Living Reels Grid',
                desc: 'Phone-size video cards that preview as you hover, with view counts.',
            },
        ],
        liveUrl: 'https://snapit-studio.vercel.app/',
        year: '2026',
        deviceType: 'phone',
        mockupImage: snapitMockup,
        featuredImage: snapitMockup,
        galleryImages: [snapitMockup, snapitDetail, jbMockup],
        accentColor: '#146C7E',
    },
];
