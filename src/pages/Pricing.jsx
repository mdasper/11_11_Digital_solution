import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { PRICING_PACKAGES, ESTIMATOR_SERVICES, ESTIMATOR_ADDONS } from '@/data/packages';
import { CONTACT_INFO } from '@/data/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

const CATEGORIES = [
  { id: 'websites', label: 'Website' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'reels', label: 'Reels' },
];

const Pricing = () => {
  const [activeCat, setActiveCat] = useState('websites');

  // Estimator state
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(ESTIMATOR_SERVICES[0].id);
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(ESTIMATOR_SERVICES.map((s) => [s.id, s.defaultUnits]))
  );
  const [selectedAddons, setSelectedAddons] = useState({
    website: [],
    marketing: [],
    reels: [],
  });

  const packages = PRICING_PACKAGES[activeCat] || [];
  const allFeatures = useMemo(() => {
    const set = new Set();
    packages.forEach((p) => p.features.forEach((f) => set.add(f)));
    return Array.from(set);
  }, [packages]);

  const activeService =
    ESTIMATOR_SERVICES.find((s) => s.id === selectedServiceId) || ESTIMATOR_SERVICES[0];
  const currentQty = quantities[activeService.id] ?? activeService.defaultUnits;
  const availableAddons = ESTIMATOR_ADDONS[activeService.id] || [];
  const activeAddonIds = selectedAddons[activeService.id] || [];

  const addonsTotal = availableAddons
    .filter((a) => activeAddonIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const estimatedTotal =
    activeService.basePrice + currentQty * activeService.unitPrice + addonsTotal;

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) => {
      const list = prev[activeService.id] || [];
      const next = list.includes(addonId)
        ? list.filter((id) => id !== addonId)
        : [...list, addonId];
      return { ...prev, [activeService.id]: next };
    });
  };

  const selectedAddonLabels = availableAddons
    .filter((a) => activeAddonIds.includes(a.id))
    .map((a) => a.label);

  const summaryText = `Estimate Request:\n• Service: ${activeService.name}\n• ${activeService.unitName}: ${currentQty}\n• Add-ons: ${selectedAddonLabels.length > 0 ? selectedAddonLabels.join(', ') : 'None'}\n• Estimated Total: ₹${estimatedTotal.toLocaleString('en-IN')}`;

  const whatsappEstimateUrl = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(summaryText)}`;

  return (
    <>
      <Helmet>
        <title>Pricing | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Transparent packages and an interactive project cost estimator for websites, marketing, and reels."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        eyebrow="Pricing"
        title="Clear packages, no hidden fees."
        intro="Choose a ready-made package or build a custom estimate tailored to your scope."
        shape="ribbon"
      />

      {/* Segmented Control & Packages */}
      <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-1 rounded-full bg-cloud p-1.5 border border-steel/40">
              {CATEGORIES.map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`relative min-h-[40px] rounded-full px-5 py-2 font-body text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pricingTabPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-navy"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {packages.map((pkg, idx) => {
              const isHighlighted = pkg.isPopular || idx === 1;
              return (
                <article
                  key={pkg.id}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                    isHighlighted
                      ? 'bg-navy text-white border-2 border-teal shadow-xl'
                      : 'bg-cloud text-navy border border-navy/10 shadow-sm'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-2xl font-bold">{pkg.name}</h2>
                      {isHighlighted && (
                        <span className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="font-heading text-3xl sm:text-4xl font-extrabold tabular-nums">
                      ₹{pkg.priceINR.toLocaleString('en-IN')}
                      {pkg.period && (
                        <span className="text-sm font-normal opacity-75"> {pkg.period}</span>
                      )}
                    </div>

                    <p className={`font-body text-sm ${isHighlighted ? 'text-steel' : 'text-navy/75'}`}>
                      {pkg.tagline}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm font-body">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-steel' : 'text-teal'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?package=${pkg.id}`}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? 'bg-white text-navy hover:bg-cloud'
                        : 'bg-navy text-white hover:bg-midnight'
                    }`}
                  >
                    {pkg.ctaText || `Choose ${pkg.name}`}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="mt-16 overflow-x-auto rounded-3xl border border-navy/10 bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead className="sticky top-0 bg-cloud border-b border-navy/10">
                <tr>
                  <th className="p-4 font-heading text-sm font-bold text-navy">Feature</th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} className="p-4 font-heading text-sm font-bold text-navy">
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10 text-sm font-body">
                {allFeatures.map((feat) => (
                  <tr key={feat}>
                    <td className="p-4 text-navy/85">{feat}</td>
                    {packages.map((pkg) => (
                      <td key={pkg.id} className="p-4">
                        {pkg.features.includes(feat) ? (
                          <CheckCircle2 className="w-4 h-4 text-teal" />
                        ) : (
                          <span className="text-navy/30">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Step-by-Step Estimator */}
      <section data-theme="dark" className="py-16 sm:py-24 bg-midnight text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel block mb-3">
              Project Estimator
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
              Build a custom estimate.
            </h2>
            <p className="font-body text-sm text-steel/80 mt-2">
              This is an indicative estimate, not a final quotation.
            </p>
          </div>

          <div className="rounded-3xl border border-steel/25 bg-navy/70 p-6 sm:p-8 space-y-8">
            {/* Stepper */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex flex-wrap gap-2">
                {['Service', 'Quantity', 'Add-ons', 'Review'].map((label, idx) => {
                  const sNum = idx + 1;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setStep(sNum)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        step === sNum
                          ? 'bg-teal text-white'
                          : 'bg-white/10 text-steel hover:bg-white/15'
                      }`}
                    >
                      {sNum}. {label}
                    </button>
                  );
                })}
              </div>

              <div className="text-right">
                <div className="text-[11px] font-mono uppercase text-steel/80">Estimated Total</div>
                <div className="font-heading text-2xl sm:text-3xl font-extrabold tabular-nums">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Step 1: Service */}
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {ESTIMATOR_SERVICES.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`text-left rounded-2xl border p-5 transition-colors ${
                      selectedServiceId === srv.id
                        ? 'bg-teal/30 border-teal text-white'
                        : 'bg-midnight/50 border-steel/20 text-steel hover:border-steel/50'
                    }`}
                  >
                    <div className="font-heading text-lg font-bold text-white mb-1">{srv.name}</div>
                    <div className="font-body text-xs">
                      Base: ₹{srv.basePrice.toLocaleString('en-IN')}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Quantity */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="font-heading text-xl font-bold">
                  How many {activeService.unitName.toLowerCase()}?
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      setQuantities((q) => ({
                        ...q,
                        [activeService.id]: Math.max(activeService.minUnits, currentQty - 1),
                      }))
                    }
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-heading text-3xl font-bold tabular-nums w-16 text-center">
                    {currentQty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantities((q) => ({
                        ...q,
                        [activeService.id]: Math.min(activeService.maxUnits, currentQty + 1),
                      }))
                    }
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-steel/80">
                  ₹{activeService.unitPrice.toLocaleString('en-IN')} per {activeService.unitName.slice(0, -1)}
                </p>
              </div>
            )}

            {/* Step 3: Add-ons */}
            {step === 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {availableAddons.map((addon) => {
                  const checked = activeAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`text-left rounded-2xl border p-4 transition-colors ${
                        checked
                          ? 'bg-teal/30 border-teal text-white'
                          : 'bg-midnight/50 border-steel/20 text-steel hover:border-steel/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-heading font-bold text-white">{addon.label}</span>
                        <span className="font-mono text-xs text-steel">
                          +₹{addon.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs opacity-80">{addon.description}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-midnight/60 border border-steel/20 p-5 space-y-2 text-sm">
                  <div><strong>Service:</strong> {activeService.name}</div>
                  <div><strong>{activeService.unitName}:</strong> {currentQty}</div>
                  <div>
                    <strong>Add-ons:</strong>{' '}
                    {selectedAddonLabels.length > 0 ? selectedAddonLabels.join(', ') : 'None'}
                  </div>
                  <div className="pt-2 border-t border-white/10 text-base font-bold">
                    Estimated Total: ₹{estimatedTotal.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappEstimateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-midnight px-6 py-3 font-body text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send to WhatsApp
                  </a>
                  <Link
                    to={`/contact?estimate=${encodeURIComponent(summaryText)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-6 py-3 font-body text-sm font-semibold hover:bg-cloud transition-colors"
                  >
                    Continue to Contact
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-4 border-t border-white/10">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="rounded-full border border-steel/30 px-5 py-2 text-sm font-semibold text-white disabled:opacity-35"
              >
                Back
              </button>
              {step < 4 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="rounded-full bg-white text-navy px-5 py-2 text-sm font-semibold hover:bg-cloud"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Pricing;
