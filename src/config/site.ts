// Site-wide settings. The navigation below mirrors the current mca80238.com menu
// exactly (labels, order and URLs), so staff and residents find things where they always have.
// Change the look in src/styles/global.css; change the menu here only if the MCA decides to.

export const site = {
  name: 'Central Park MCA',
  legalName: 'Master Community Association',
  tagline: 'Parks, pools, programs and community services for Central Park, Denver 80238',
  mission:
    "The Master Community Association is a 501(c)4 non-profit whose mission is to operate Denver's Historic Airport District through parks and recreation management, programming, and the long-term sustainability of its facilities and assets.",
  phone: '303.388.0724',
  phoneHref: 'tel:3033880724',
  phoneHours: '10:00am - 4:00pm, M-F',
  fax: '303.388.1673',
  address: '8371 E Northfield Blvd., Denver, CO 80238',
  addressNote: 'Closed weekends and holidays',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=8371+E+Northfield+Blvd+Denver+CO+80238',
  social: {
    facebook: 'https://www.facebook.com/MCA80238',
    instagram: 'https://www.instagram.com/mca80238/',
  },
  app: {
    google: 'https://play.google.com/store/apps/details?id=com.captivate.mymca',
    apple: 'https://apps.apple.com/us/app/my-mca/id1556365411',
  },
};

export type NavLink = { label: string; href: string; external?: boolean };
export type NavSection = { label: string; href: string; items: NavLink[] };

export const ACTIVENET_URL =
  'https://anc.apm.activecommunities.com/mca/home?onlineSiteId=0&from_original_cui=true';
export const ASSESSMENTS_URL = 'https://engage.goenumerate.com/s/mastercommunity/';

// Top utility bar, same items as today.
export const utilityLinks: NavLink[] = [
  { label: 'FAQs', href: '/faq' },
  { label: 'My ActiveNet', href: ACTIVENET_URL, external: true },
  { label: 'My Assessments', href: ASSESSMENTS_URL, external: true },
  { label: 'Contact', href: '/mca-info/contact-information' },
  { label: 'Pool Status', href: '/pool-status' },
  { label: 'Search', href: '/search' },
];

// Main menu: identical to the current site.
export const nav: NavSection[] = [
  {
    label: 'Our Story',
    href: '/our-story',
    items: [
      { label: 'Our History', href: '/the-stapleton-story' },
      { label: 'Staff Directory', href: '/mca-info/staff-directory' },
      { label: 'Community Delegates', href: '/mca-info/community-delegates' },
      { label: 'Board of Directors', href: '/mca-info/board-of-directors' },
      { label: 'Board & Annual Meetings', href: '/mca-info/board-meetings/2026' },
      { label: 'Quarterly Financials', href: '/mca-info/financials/2026' },
      { label: 'Assessment Schedules', href: '/community-assessments' },
      { label: 'Governing Documents', href: '/mca-info/governing-documents' },
      { label: 'Employment Opportunities', href: '/mca-info/employment-opportunities' },
    ],
  },
  {
    label: 'Parks',
    href: '/parks',
    items: [
      { label: 'Parks Overview', href: '/parks' },
      { label: 'Parks Map', href: '/parks/map' },
      { label: 'Park Rules', href: '/parks/park-rules' },
      { label: 'Baseball / Softball', href: '/parks/baseball' },
      { label: 'Reserve a Park', href: '/parks/reserve-a-facility' },
      { label: 'Public Art', href: '/public-art' },
    ],
  },
  {
    label: 'Pools',
    href: '/pools',
    items: [
      { label: 'Pools Overview', href: '/pools' },
      { label: 'Entry Fees', href: '/pools/aquatic-centers/entry-fees' },
      { label: 'Resident Membership - Active Pass', href: '/pools/resident-membership-cards' },
      { label: 'Aquatic Facilities', href: '/pools/aquatic-facilities' },
      { label: 'Swim Teams', href: '/pools/swim-teams' },
      { label: 'Swim Lessons', href: '/pools/swim-lessons' },
      { label: 'Junior Lifeguarding Program', href: '/pools/junior-lifeguarding-program' },
      { label: 'Lifeguard Training', href: '/pools/training' },
      { label: 'Swim Conditioning', href: '/pools/swim-conditioning' },
      { label: 'Aquatic Updates', href: '/aquatic-holidays-mca' },
    ],
  },
  {
    label: 'Programs',
    href: '/programs',
    items: [
      { label: 'Programs Overview', href: '/programs' },
      { label: 'Signature Events', href: '/programs/signature-events' },
      { label: 'Community Gardens', href: '/programs/community-programs' },
      { label: 'The Cube', href: '/facilities/the-cube' },
      { label: 'Sponsorships', href: '/programs/sponsorships' },
      { label: 'Become a Vendor', href: '/programs/become-a-vendor' },
      { label: 'MCA Calendar', href: '/mca-calendar' },
    ],
  },
  {
    label: 'What We Do',
    href: '/what-we-do',
    items: [
      { label: 'What We Do Overview', href: '/what-we-do' },
      { label: 'Assessment Management', href: '/what-we-do/assessment-management-tools' },
      { label: 'Property Sales & Transfers', href: '/what-we-do/property-transfers' },
      { label: 'Community Maintenance', href: '/what-we-do/community-maintenance' },
      { label: 'Rules and Regulations', href: '/what-we-do/community-standards-violations' },
      { label: 'Animal Issues', href: '/what-we-do/animal-issues' },
      { label: 'Mailboxes', href: '/what-we-do/mailboxesandcbus' },
      { label: 'Community Alleys', href: '/what-we-do/community-alleys' },
      { label: 'Snow Removal', href: '/what-we-do/snow-removal' },
      { label: 'Mosquito Mitigation', href: '/what-we-do/mosquito-mitigation' },
      { label: 'Design Review Board', href: '/what-we-do/design-review-board' },
      { label: 'Contact Us', href: '/mca-info/contact-information' },
      { label: 'Front Desk Hours', href: '/front-desk-hours' },
    ],
  },
  {
    label: 'Resource Directory',
    href: '/resource-directory',
    items: [
      { label: 'Resource Directory', href: '/resource-directory' },
      { label: 'My ActiveNet', href: ACTIVENET_URL, external: true },
      { label: 'My Assessments', href: ASSESSMENTS_URL, external: true },
      { label: 'Sub HOAs', href: '/resource-directory/sub-associations' },
      // These two paths are spelled "esource-directory" on the live site. Kept so old links keep working.
      { label: 'Community Organizations', href: '/esource-directory/community-organizations' },
      { label: 'Important Contacts', href: '/resource-directory/important-contacts' },
      { label: 'Maps and Downloads', href: '/esource-directory/maps-and-downloads' },
      { label: 'The NE Denver Front Porch', href: 'https://frontporchne.com/', external: true },
    ],
  },
];

// Footer "MCA Information" column, same as today's homepage list.
export const footerLinks: NavLink[] = [
  { label: 'Board & Annual Meetings', href: '/mca-info/board-meetings/2026' },
  { label: 'Governing Documents', href: '/mca-info/governing-documents' },
  { label: 'Quarterly Financials', href: '/mca-info/financials/2026' },
  { label: 'Staff Directory', href: '/mca-info/staff-directory' },
  { label: 'Employment Opportunities', href: '/mca-info/employment-opportunities' },
  { label: 'Front Desk Hours', href: '/front-desk-hours' },
];

export const sponsors: { name: string; href: string }[] = [
  { name: 'Colorado Rapids', href: 'https://www.coloradorapids.com/' },
  { name: 'Riverside Church', href: 'https://www.riversidechurch.family/' },
  { name: 'Central Park Cleaning', href: 'https://centralparkcleaning.com/' },
  { name: 'Trial Proven', href: 'https://www.trialproven.com/' },
  { name: 'WOW Window Boxes', href: 'https://wowwindowboxes.com/denver/' },
];

/** Which top-level section a path belongs to, for highlighting the menu and breadcrumbs. */
export function sectionFor(path: string): NavSection | undefined {
  const p = path.replace(/\/$/, '') || '/';
  const hit = nav.find((s) => s.href === p || s.items.some((i) => !i.external && i.href === p));
  if (hit) return hit;
  // Individual pool pages belong under Pools; other facility pages under Parks.
  if (/^\/facilities\/.+-pool$/.test(p)) return nav.find((s) => s.href === '/pools');
  if (p.startsWith('/facilities/')) return nav.find((s) => s.href === '/parks');
  return undefined;
}

/** The current page's path without the deploy sub-folder (e.g. "/MCA80238-site/parks/" -> "/parks"). */
export function pagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p.replace(/\/$/, '') || '/';
}
