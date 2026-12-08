// All third-party hookups read from environment variables (see .env.example),
// so staff can switch them on in Netlify/Vercel settings without touching code.
const env = import.meta.env;
const v = (x: string | undefined) => (x && x.trim()) || undefined;

export const integrations = {
  tripleseatEmbedSrc: v(env.PUBLIC_TRIPLESEAT_EMBED_SRC),
  tripleseatFormUrl: v(env.PUBLIC_TRIPLESEAT_FORM_URL),
  bookingsUrl: v(env.PUBLIC_BOOKINGS_URL),
  calendarEmbedUrl: v(env.PUBLIC_CALENDAR_EMBED_URL),
  newsletterAction: v(env.PUBLIC_NEWSLETTER_ACTION),
  newsletterEmailField: v(env.PUBLIC_NEWSLETTER_EMAIL_FIELD) ?? 'EMAIL',
  poolStatusEmbedUrl: v(env.PUBLIC_POOL_STATUS_EMBED_URL),
  plausibleDomain: v(env.PUBLIC_PLAUSIBLE_DOMAIN),
  ga4Id: v(env.PUBLIC_GA4_ID),
};
