// Homepage content that staff change often. Edit here; the layout picks it up.
export const homeHero = {
  eyebrow: 'MCA Community Delegate Elections',
  title: "Annual Members' Meeting & 2027 Delegate Welcome",
  text: 'Wednesday, December 16 · 6pm',
  primary: { label: '2027 Delegate Nominees', href: '/mca-info/community-delegates' },
  secondary: { label: 'Full Calendar', href: '/mca-calendar' },
};

// The big "what do you need?" buttons under the hero. Each points to an existing page.
export const quickActions = [
  { icon: '🏊', label: 'Pool status & hours', text: 'Open today?', href: '/pool-status' },
  { icon: '💳', label: 'Pay assessments', text: 'My Assessments portal', href: 'https://engage.goenumerate.com/s/mastercommunity/', external: true },
  { icon: '🌳', label: 'Reserve a park', text: 'Parks, fields, picnic areas', href: '/parks/reserve-a-facility' },
  { icon: '🎉', label: 'Book The Cube', text: 'Event hall for up to 275', href: '/facilities/the-cube' },
  { icon: '📝', label: 'Register for programs', text: 'Swim lessons, classes, camps', href: 'https://anc.apm.activecommunities.com/mca/home?onlineSiteId=0&from_original_cui=true', external: true },
  { icon: '📅', label: 'Events calendar', text: "What's on in Central Park", href: '/mca-calendar' },
  { icon: '🏠', label: 'Buying or selling?', text: 'Property sales & transfers', href: '/what-we-do/property-transfers' },
  { icon: '💬', label: 'Report an issue', text: 'Complaint or suggestion', href: '/mca-info/contact-information' },
];

// "Pools & Aquatics" band on the homepage.
export const poolLinks = [
  { label: 'Pool Status', text: 'Which pools are open right now', href: '/pool-status' },
  { label: 'Entry Fees', text: 'Daily admission and punch passes', href: '/pools/aquatic-centers/entry-fees' },
  { label: 'Active Pass', text: 'Resident membership cards', href: '/pools/resident-membership-cards' },
  { label: 'Swim Lessons', text: 'Lessons for every age and level', href: '/pools/swim-lessons' },
  { label: 'Swim Teams', text: 'Competitive and recreational teams', href: '/pools/swim-teams' },
  { label: 'Aquatic Facilities', text: 'Our seven pools, hours and amenities', href: '/pools/aquatic-facilities' },
];
