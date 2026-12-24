import { PROJECTS } from '@/data/projects';
import { PRICING_PACKAGES } from '@/data/packages';

export function validateSiteData() {
  if (!import.meta.env.DEV) return;

  PROJECTS.forEach((project, idx) => {
    const missing = ['id', 'slug', 'title', 'industry', 'tagline'].filter(
      (key) => !project[key]
    );
    if (missing.length > 0) {
      console.warn(
        `[Data Check] Project at index ${idx} ("${project.title || 'unnamed'}") is missing: ${missing.join(', ')}`
      );
    }
  });

  Object.entries(PRICING_PACKAGES).forEach(([category, list]) => {
    list.forEach((pkg, idx) => {
      const missing = ['id', 'name', 'priceINR'].filter(
        (key) => pkg[key] === undefined || pkg[key] === ''
      );
      if (missing.length > 0) {
        console.warn(
          `[Data Check] Package in "${category}" at index ${idx} ("${pkg.name || 'unnamed'}") is missing: ${missing.join(', ')}`
        );
      }
    });
  });
}
