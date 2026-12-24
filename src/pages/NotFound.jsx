import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import logoImg from '@/assets/logo-clean.png';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | 11 11 Digital Solutions</title>
      </Helmet>

      <section
        data-theme="light"
        className="min-h-[80vh] bg-cloud flex items-center justify-center px-5 py-28 text-center"
      >
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-3 sm:gap-5 font-heading text-7xl sm:text-9xl font-extrabold text-navy select-none">
            <span>4</span>
            <img
              src={logoImg}
              alt="11 11"
              className="h-16 sm:h-24 w-auto object-contain"
            />
            <span>4</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-navy tracking-tight">
            This page doesn’t exist.
          </h1>

          <p className="font-body text-base text-navy/75">
            The link may be outdated or mistyped. Head back home or explore our recent work.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 font-body text-sm font-semibold hover:bg-midnight transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white text-navy px-6 py-3 font-body text-sm font-semibold hover:bg-cloud transition-colors"
            >
              View Work
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
