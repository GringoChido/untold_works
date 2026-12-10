export const SITE_URL = 'https://untold.works';
export const SITE_NAME = 'Untold.works';
export const TAGLINE = 'Creative leadership & brand storytelling';

export const EMAIL = 'joshua@untold.works';
export const PHONE_DISPLAY = '+1 (917) 665-1221';
export const PHONE_HREF = 'tel:+19176651221';
export const PROJECT_CONTACT_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Let’s discuss a project')}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/semolik/';
export const CONTACT_HREF = EMAIL ? `mailto:${EMAIL}?subject=${encodeURIComponent('Let’s talk')}` : LINKEDIN_URL;
export const CONTACT_LABEL = EMAIL ? 'Email' : 'LinkedIn';

/** Layer 08, Scale, stays off until launch. Set VITE_FEATURE_SCALE=true to show it. */
export const FEATURE_SCALE = import.meta.env.VITE_FEATURE_SCALE === 'true';

/** The Studio's two ways in. The site has no form, so each opens an email with its subject set. */
export const STUDIO_PILOT_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Studio pilot')}`;
export const STUDIO_BRIEF_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Studio brief')}`;
export const ROLE_CONTACT_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Senior leadership opportunity')}`;
export const RESUME_HREF = '/Joshua-Semolik-Resume.pdf';
export const HEADLINE = 'Director of Integrated Marketing | Creative Direction & Applied AI';
export const LOCATION = 'Austin, Texas';
