import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Phone, Mail, MessageCircle, Copy, Check, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { PageHero } from '@/components/layout/PageHero';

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

const TIMELINES = [
  '1–2 Weeks',
  '2–4 Weeks',
  '1–2 Months',
  'Flexible',
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [copiedKey, setCopiedKey] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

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

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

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

  return (
    <>
      <Helmet>
        <title>Contact | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Start a project with 11 11 Digital Solutions via WhatsApp, phone, or Gmail."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        eyebrow="Contact"
        title="Let’s talk about your project."
        intro="Reach out directly by phone, WhatsApp, or Gmail—or fill out the quick brief below."
        shape="orbit"
      />

      {/* Three Contact Cards */}
      <section data-theme="light" className="py-12 bg-surface border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Phone */}
          <div className="rounded-3xl border border-navy/10 bg-cloud p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <Phone className="w-5 h-5 text-teal" />
              <button
                type="button"
                onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
              >
                {copiedKey === 'phone' ? <Check className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-navy/60 mb-1">Call</div>
              <a
                href={`tel:+${CONTACT_INFO.phoneRaw}`}
                className="font-heading text-lg font-bold text-navy hover:text-teal transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="rounded-3xl border border-navy/10 bg-cloud p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <button
                type="button"
                onClick={() => handleCopy('wa', CONTACT_INFO.phone)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
              >
                {copiedKey === 'wa' ? <Check className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'wa' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-navy/60 mb-1">WhatsApp</div>
              <a
                href={CONTACT_INFO.whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-lg font-bold text-navy hover:text-teal transition-colors"
              >
                Message on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Gmail */}
          <div className="rounded-3xl border border-navy/10 bg-cloud p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <Mail className="w-5 h-5 text-teal" />
              <button
                type="button"
                onClick={() => handleCopy('email', CONTACT_INFO.email)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
              >
                {copiedKey === 'email' ? <Check className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-navy/60 mb-1">Gmail</div>
              <a
                href={CONTACT_INFO.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-base font-bold text-navy hover:text-teal transition-colors break-all"
              >
                {CONTACT_INFO.email}
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Conversational Form */}
      <section data-theme="light" className="py-16 sm:py-24 bg-surface">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-3xl border border-navy/10 bg-cloud p-6 sm:p-10 space-y-6 shadow-sm"
          >
            {/* Conversational Intro */}
            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block font-heading text-sm font-bold text-navy mb-1.5">
                  My name is *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  {...register('name', { required: 'Please enter your name.' })}
                  className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-business" className="block font-heading text-sm font-bold text-navy mb-1.5">
                  I run
                </label>
                <input
                  id="contact-business"
                  type="text"
                  placeholder="Your company or brand name"
                  {...register('business')}
                  className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="block font-heading text-sm font-bold text-navy mb-1.5">
                  And I need
                </label>
                <select
                  id="contact-service"
                  {...register('service')}
                  className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
                >
                  {SERVICES_LIST.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-phone" className="block font-heading text-sm font-bold text-navy mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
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
                  className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
                />
                {errors.phone && (
                  <p id="contact-phone-error" className="mt-1 text-xs text-red-600">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-heading text-sm font-bold text-navy mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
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
                  className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-xs text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Budget Chips */}
            <div>
              <span className="block font-heading text-sm font-bold text-navy mb-2">
                Budget Range
              </span>
              <div className="flex flex-wrap gap-2">
                {BUDGET_RANGES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setValue('budget', b)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                      selectedBudget === b
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-navy border-navy/15 hover:border-teal'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Chips */}
            <div>
              <span className="block font-heading text-sm font-bold text-navy mb-2">
                Timeline
              </span>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setValue('timeline', t)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                      selectedTimeline === t
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-navy border-navy/15 hover:border-teal'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block font-heading text-sm font-bold text-navy mb-1.5">
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us a little more about what you want to build..."
                {...register('message')}
                className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:border-teal"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white px-8 py-3.5 font-body text-sm font-semibold hover:bg-midnight transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Continue to WhatsApp
            </button>

            {/* Post-submit state */}
            {whatsappUrl && (
              <div className="rounded-2xl border border-teal/40 bg-white p-5 space-y-3">
                <p className="font-heading text-sm font-bold text-navy">
                  WhatsApp opened — press send to complete your enquiry.
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-teal hover:underline"
                  >
                    Didn’t open? Retry WhatsApp
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CONTACT_INFO.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-navy hover:underline"
                  >
                    Or send via Gmail instead
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
