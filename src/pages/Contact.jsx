import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  ChevronDown,
  Check,
  CircleAlert,
} from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { Magnetic } from '@/components/motion/Magnetic';
import { CopyButton } from '@/components/ui/CopyButton';
import { Eyebrow } from '@/components/services/ServiceDetailSections';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import contactHeroHandshakeImg from '@/assets/unique/c-contact-hero-handshake.jpg';
import contactHandshakeImg from '@/assets/unique/c-contact-handshake.jpg';
import contactConsultantImg from '@/assets/unique/c-contact-consultant.jpg';
import contactTeamImg from '@/assets/unique/c-contact-team.jpg';

const SERVICES_LIST = [
  'Website Development',
  'Digital Marketing',
  'Reels Production',
  'Video Editing',
];

const BUDGET_RANGES = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000+',
];

const TIMELINES = ['1–2 Weeks', '2–4 Weeks', '1–2 Months', 'Flexible'];

const inputClass = (hasError) =>
  `peer w-full rounded-2xl border bg-white px-4 pb-2.5 pt-7 font-body text-[15px] text-navy shadow-[inset_0_2px_8px_rgba(29,53,80,0.05)] transition-all duration-300 placeholder:text-transparent focus:placeholder:text-navy/35 focus:outline-none motion-reduce:transition-none ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
      : 'border-navy/15 hover:border-steel focus:border-teal focus:ring-4 focus:ring-teal/15'
  }`;

const floatingLabelClass = (hasError) =>
  `pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-sm font-bold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none peer-focus:top-[1.05rem] peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.12em] peer-[:not(:placeholder-shown)]:top-[1.05rem] peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.12em] ${
    hasError ? 'text-red-600 peer-focus:text-red-600' : 'text-navy peer-focus:text-teal'
  }`;

function FieldError({ id, error }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          id={id}
          role="alert"
          initial={reduced ? false : { opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }}
          transition={{ duration: reduced ? 0 : 0.3, ease: EASE.out }}
          className="flex items-center gap-1.5 overflow-hidden pt-1.5 font-body text-xs font-medium text-red-600"
        >
          <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error.message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function ChipGroup({ label, options, value, onChange, layoutId }) {
  const reduced = useReducedMotion();
  return (
    <fieldset>
      <legend className="mb-2.5 font-display text-sm font-bold text-navy">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={selected}
              className={`relative inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 font-body text-xs font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.97] motion-reduce:transition-none sm:text-[13px] ${
                selected
                  ? 'border-transparent text-white'
                  : 'border-navy/15 bg-white text-navy hover:-translate-y-px hover:border-teal/60 motion-reduce:transform-none'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={layoutId}
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] shadow-[0_14px_30px_-14px_rgba(29,53,80,0.85)]"
                />
              )}
              {selected && <Check className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />}
              <span className="relative z-10">{option}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const Contact = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const reduced = useReducedMotion();

  const packageParam = searchParams.get('package');
  const estimateParam = searchParams.get('estimate') || location.state?.estimate || '';

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      business: '',
      service: SERVICES_LIST[0],
      phone: '',
      email: '',
      budget: BUDGET_RANGES[1],
      timeline: TIMELINES[1],
      message: packageParam
        ? `Interested in package: ${packageParam}`
        : estimateParam || '',
    },
  });

  useEffect(() => {
    if (packageParam) {
      setValue('message', `Interested in package: ${packageParam}`);
    } else if (estimateParam) {
      setValue('message', estimateParam);
    }
  }, [packageParam, estimateParam, setValue]);

  const selectedBudget = watch('budget');
  const selectedTimeline = watch('timeline');

  const onSubmit = (data) => {
    const text = [
      `Hello 11 11 Digital Solutions!`,
      `My name is ${data.name}, I run ${data.business || 'my business'}, and I need ${data.service}.`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      data.message ? `Details: ${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const contactCards = [
    {
      key: 'phone',
      label: 'Call',
      Icon: Phone,
      iconClass: 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white',
      copyText: CONTACT_INFO.phone,
      content: (
        <a
          href={`tel:+${CONTACT_INFO.phoneRaw}`}
          className="font-display text-lg font-bold tracking-[-0.01em] text-white transition-colors duration-300 hover:text-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
        >
          {CONTACT_INFO.phone}
        </a>
      ),
    },
    {
      key: 'wa',
      label: 'WhatsApp',
      Icon: MessageCircle,
      iconClass: 'bg-[#25D366] text-white',
      copyText: CONTACT_INFO.phone,
      content: (
        <a
          href={CONTACT_INFO.whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-[-0.01em] text-white transition-colors duration-300 hover:text-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
        >
          Chat on WhatsApp
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </a>
      ),
    },
    {
      key: 'email',
      label: 'Gmail',
      Icon: Mail,
      iconClass: 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white',
      copyText: CONTACT_INFO.email,
      content: (
        <a
          href={CONTACT_INFO.gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 break-all font-display text-base font-bold tracking-[-0.01em] text-white transition-colors duration-300 hover:text-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
        >
          {CONTACT_INFO.email}
          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </a>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Tell us about your project on WhatsApp, by phone or by email. We reply personally."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        eyebrow="Say Hello"
        title="Tell us what you want to build."
        intro="Call us, message us on WhatsApp, or fill the short form below. Simple words are fine, we will take it from there."
        shape="orbit"
        image={contactHeroHandshakeImg}
        imageAlt="A handshake starting a new project together"
        imageCaption="It starts with a hello"
      />

      {/* Contact cards */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-12 text-white sm:py-16">
        <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp className="mb-10">
            <Eyebrow dark>Get in Touch</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl">
              Choose how to reach us.
            </LetterStream>
          </FadeUp>
          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {contactCards.map(({ key, label, Icon, iconClass, copyText, content }) => (
              <StaggerItem key={key} className="h-full">
                <div className="group relative flex h-full flex-col justify-between gap-7 overflow-hidden rounded-[28px] border border-steel/20 bg-navy/60 p-6 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-steel/45 hover:bg-navy/80 hover:shadow-[0_34px_72px_-32px_rgba(0,0,0,0.8)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-32 w-32 rounded-full bg-teal/25 blur-2xl transition-transform duration-700 group-hover:scale-150 motion-reduce:transition-none"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-[0_16px_34px_-14px_rgba(29,53,80,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none ${iconClass}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CopyButton text={copyText} />
                  </div>
                  <div className="relative">
                    <div className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-steel">
                      {label}
                    </div>
                    {content}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Conversational form */}
      <section data-theme="light" className="relative overflow-hidden bg-cloud py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 top-24 h-96 w-96 rounded-full bg-steel/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 bottom-0 h-96 w-96 rounded-full bg-cloud blur-3xl"
        />
        <div className="relative grid w-full grid-cols-1 items-start gap-6 px-[clamp(1.25rem,4vw,4.5rem)] lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
          {/* Side imagery: main photo + small gallery (illustrative) */}
          <FadeUp className="min-w-0 lg:sticky lg:top-28">
            <div className="space-y-4 sm:space-y-5">
              <figure className="group relative overflow-hidden rounded-[32px] shadow-[0_40px_90px_-40px_rgba(14,34,56,0.7)] ring-1 ring-navy/10">
                <img
                  src={contactHandshakeImg}
                  alt="Two people shaking hands to start a project together"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none lg:aspect-[10/11]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(205deg,rgba(20,108,126,0.10)_0%,transparent_45%,rgba(10,26,44,0.82)_100%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="mb-3 inline-flex rounded-full border border-white/35 bg-midnight/45 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    Websites · Marketing · Reels
                  </span>
                  <LetterStream as="span" className="block max-w-sm font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-[1.7rem]">
                    Tell us where you are. We will plan the next step together.
                  </LetterStream>
                </figcaption>
              </figure>

              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <figure className="group relative overflow-hidden rounded-[24px] shadow-[0_28px_60px_-32px_rgba(14,34,56,0.6)] ring-1 ring-navy/10">
                  <img
                    src={contactConsultantImg}
                    alt="A consultant talking through a project plan"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,26,44,0.55)_100%)]" />
                </figure>
                <figure className="group relative overflow-hidden rounded-[24px] shadow-[0_28px_60px_-32px_rgba(14,34,56,0.6)] ring-1 ring-navy/10">
                  <img
                    src={contactTeamImg}
                    alt="A team reviewing work together around a table"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(20,108,126,0.45)_100%)]" />
                </figure>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="min-w-0">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="relative space-y-7 overflow-hidden rounded-[32px] border border-navy/10 bg-cloud/70 p-6 shadow-[0_44px_100px_-44px_rgba(14,34,56,0.65)] sm:p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#146C7E,#A9CBDD,#1D3550)]"
              />
              <div>
                <Eyebrow>Tell Us in 1 Minute</Eyebrow>
                <LetterStream as="h2" className="mt-4 font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-navy sm:text-3xl">
                  Tell us about your project.
                </LetterStream>
              </div>

              <div className="space-y-5">
                <div className="relative">
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    {...register('name', { required: 'Please enter your name.' })}
                    className={inputClass(errors.name)}
                  />
                  <label htmlFor="contact-name" className={floatingLabelClass(errors.name)}>
                    My name is *
                  </label>
                  <FieldError id="contact-name-error" error={errors.name} />
                </div>

                <div className="relative">
                  <input
                    id="contact-business"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your business name"
                    {...register('business')}
                    className={inputClass(false)}
                  />
                  <label htmlFor="contact-business" className={floatingLabelClass(false)}>
                    I run
                  </label>
                </div>

                <div className="relative">
                  <label
                    htmlFor="contact-service"
                    className="pointer-events-none absolute left-4 top-[1.05rem] z-10 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-teal"
                  >
                    And I need
                  </label>
                  <select
                    id="contact-service"
                    {...register('service')}
                    className="w-full cursor-pointer appearance-none rounded-2xl border border-navy/15 bg-white px-4 pb-2.5 pr-12 pt-7 font-body text-[15px] font-medium text-navy shadow-[inset_0_2px_8px_rgba(29,53,80,0.05)] transition-all duration-300 hover:border-steel focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/15 motion-reduce:transition-none"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="relative">
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    {...register('phone', {
                      required: 'Please enter your mobile number.',
                      pattern: {
                        value: /^(\+91[\s-]?)?[6-9]\d{9}$/,
                        message: 'Enter a valid 10-digit Indian mobile number.',
                      },
                    })}
                    className={inputClass(errors.phone)}
                  />
                  <label htmlFor="contact-phone" className={floatingLabelClass(errors.phone)}>
                    Phone Number *
                  </label>
                  <FieldError id="contact-phone-error" error={errors.phone} />
                </div>

                <div className="relative">
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    {...register('email', {
                      required: 'Please enter your email address.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    })}
                    className={inputClass(errors.email)}
                  />
                  <label htmlFor="contact-email" className={floatingLabelClass(errors.email)}>
                    Email Address *
                  </label>
                  <FieldError id="contact-email-error" error={errors.email} />
                </div>
              </div>

              <ChipGroup
                label="Your Budget"
                options={BUDGET_RANGES}
                value={selectedBudget}
                onChange={(value) => setValue('budget', value)}
                layoutId="contactBudgetPill"
              />

              <ChipGroup
                label="When Do You Need It?"
                options={TIMELINES}
                value={selectedTimeline}
                onChange={(value) => setValue('timeline', value)}
                layoutId="contactTimelinePill"
              />

              <div className="relative">
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell us, in simple words, what you want..."
                  {...register('message')}
                  className={`${inputClass(false)} resize-y leading-relaxed peer-[:not(:placeholder-shown)]:pt-7`}
                />
                <label
                  htmlFor="contact-message"
                  className="pointer-events-none absolute left-4 top-6 font-display text-sm font-bold text-navy transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none peer-focus:top-[1.05rem] peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-teal peer-[:not(:placeholder-shown)]:top-[1.05rem] peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.12em]"
                >
                  A Few Details
                </label>
              </div>

              <Magnetic className="w-full sm:w-auto">
                <button
                  type="submit"
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-8 py-3.5 font-body text-sm font-semibold text-white shadow-[0_22px_48px_-18px_rgba(29,53,80,0.9)] transition-all duration-300 hover:shadow-[0_28px_56px_-18px_rgba(29,53,80,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none" aria-hidden="true" />
                  Send on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </button>
              </Magnetic>

              {/* Post-submit success state */}
              <AnimatePresence initial={false}>
                {whatsappUrl && (
                  <motion.div
                    role="status"
                    initial={reduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: reduced ? 0 : 0.5, ease: EASE.out }}
                    className="relative overflow-hidden rounded-[24px] border border-teal/40 bg-white p-6 shadow-[0_28px_60px_-34px_rgba(29,53,80,0.65)] sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-teal/15 blur-2xl"
                    />
                    <div className="relative flex items-start gap-4">
                      <motion.span
                        initial={reduced ? false : { scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 320, damping: 18, delay: 0.12 }
                        }
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white shadow-[0_16px_34px_-14px_rgba(29,53,80,0.85)]"
                        aria-hidden="true"
                      >
                        <Check className="h-6 w-6" />
                      </motion.span>
                      <div className="space-y-3">
                        <p className="font-display text-base font-bold tracking-[-0.01em] text-navy">
                          WhatsApp is open. Just press send, and we will take it from there.
                        </p>
                        <div className="flex flex-wrap gap-x-5 gap-y-2 font-body text-xs font-semibold">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-teal transition-colors hover:text-navy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                          >
                            Did it not open? Try WhatsApp again
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={CONTACT_INFO.gmailComposeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-navy transition-colors hover:text-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                          >
                            Or send it by email instead
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </FadeUp>
        </div>
      </section>
    </>
  );
};

export default Contact;
