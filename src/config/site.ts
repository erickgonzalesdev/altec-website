export const site = {
  name: 'ALTEC Solutions',
  shortName: 'ALTEC',
  tagline: 'Managed IT for Springfield businesses',
  url: 'https://altecusa.com',
  phoneDisplay: '(417) 862-6136',
  phoneHref: 'tel:+14178626136',
  supportEmail: 'admin@altecsales.com',
  address: {
    street: '1860 West Arbor Street Suite 100',
    city: 'Springfield',
    region: 'Missouri',
    regionCode: 'MO',
    postalCode: '65807',
  },
  hours: 'Open 24/7',
  since: 2000,
  teamViewerUrl: 'https://get.teamviewer.com/altecusa',
  social: {
    facebook: 'https://www.facebook.com/AltecComputers',
    linkedin: 'https://www.linkedin.com/company/altec-solutions-group/about/',
  },
  /**
   * Halo wiring comes later. Leave these empty until the real
   * portal URL and ticket endpoint exist. Pages read these values
   * and only render Halo actions when they are set.
   */
  haloPortalUrl: '',
  haloTicketEndpoint: '',
  contactFormAction: '',
} as const;

export const formattedAddress = `${site.address.street}, ${site.address.city}, ${site.address.regionCode} ${site.address.postalCode}`;
