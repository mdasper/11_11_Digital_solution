/**
 * Site-wide effect switches. Existing flags keep their values;
 * newer chrome/motion flags default on and are all disabled
 * automatically when the visitor prefers reduced motion.
 */
export const EFFECTS_CONFIG = {
  customCursor: false,
  twinBarRail: true,
  footerConfetti: true,
  whatsappFloat: true,

  // Chrome
  glassNavbar: true,
  navScrollProgress: true,
  pageTransition: true,
  preloader: true,

  // Pointer-driven polish (fine-pointer devices only)
  magneticHover: true,
  cardTilt: true,
  cardSpotlight: true,

  // Ambient
  filmGrain: true,
  heroOrbs: true,
};
