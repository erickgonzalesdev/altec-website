export type ServicePage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  summary: string;
  outcomes: string[];
  sections: { heading: string; body: string }[];
  parent?: { href: string; label: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: 'managed-it-services',
    title: 'Managed IT Services',
    seoTitle: 'Managed IT Services | Springfield, MO | ALTEC Solutions',
    description:
      'Flat-rate managed IT for small and mid-sized businesses in Springfield and Missouri. Monitoring, help desk, security, and vendor management.',
    eyebrow: 'IT Services',
    summary:
      'Enterprise-level IT for Missouri SMBs, delivered at a predictable monthly rate so downtime and surprise repair bills stop running the business.',
    outcomes: [
      'Predictable flat-rate IT budget',
      'Problems caught before users feel them',
      'One partner for support, security, and vendors',
    ],
    sections: [
      {
        heading: 'Outsourced IT that stays ahead of trouble',
        body: 'ALTEC monitors, maintains, and supports the systems your team depends on. The goal is simple: keep people working, keep costs stable, and keep technology from becoming a daily interruption.',
      },
      {
        heading: 'What the managed plan covers',
        body: 'Remote monitoring and maintenance, comprehensive IT support, vendor management, security, and a help desk staffed by experienced technicians. We also provide consulting, co-managed support, server care, and infrastructure work when the environment needs more than day-to-day coverage.',
      },
    ],
  },
  {
    slug: 'managed-it-services/managed-services',
    title: 'Managed Services',
    seoTitle: 'Managed Services | Springfield, MO | ALTEC Solutions',
    description:
      'Flat-rate managed services for Springfield SMBs: monitoring, help desk, security, and vendor management without surprise repair bills.',
    eyebrow: 'Managed IT',
    summary:
      'A flat-rate plan that turns unpredictable break-fix costs into a monthly operating expense and keeps your staff focused on their work.',
    outcomes: [
      'No surprise repair invoices for covered work',
      'After-hours updates so mornings start clean',
      'Coverage when an internal admin is out',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Budget IT without the hourly surprise',
        body: 'Covered support is delivered on a flat monthly fee based on your environment. Costly repairs no longer have to become emergency capital expenses, which makes the IT budget easier to plan.',
      },
      {
        heading: 'Prevent the outage instead of racing it',
        body: 'Remote monitoring and maintenance catch many issues before they interrupt the workday. Software updates happen outside regular hours so workstations are ready when staff arrive.',
      },
      {
        heading: 'Dependable coverage',
        body: 'Network issues do not wait for a convenient day. Managed services include remote monitoring, comprehensive support, vendor management, security, and a help desk with experienced technicians.',
      },
    ],
  },
  {
    slug: 'managed-it-services/co-managed-it',
    title: 'Co-Managed IT',
    seoTitle: 'Co-Managed IT Services | Springfield, MO | ALTEC Solutions',
    description:
      'Co-managed IT for Springfield businesses with an internal team. Extra coverage, security patching, and help desk capacity at a flat rate.',
    eyebrow: 'Managed IT',
    summary:
      'Give your in-house IT staff backup for support load, vacations, and security work without adding another full-time salary.',
    outcomes: [
      'Coverage when internal staff are overloaded or out',
      'Patch and security work that does not slip',
      'Flat-rate capacity that scales with the team',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Support for the team you already have',
        body: 'Growing SMBs often have IT staff buried in tickets. Co-managed IT takes overflow work, routine maintenance, and specialized issues so internal staff can stay on projects that move the business.',
      },
      {
        heading: 'Security and operations stay current',
        body: 'Remote monitoring and automated security updates keep patching from falling behind while your team handles change work. Employees still have a clear path to help when something breaks.',
      },
    ],
  },
  {
    slug: 'managed-it-services/comprehensive-it-support',
    title: 'Comprehensive IT Support',
    seoTitle: 'Comprehensive IT Support | Springfield, MO | ALTEC Solutions',
    description:
      'Computer and network support for Missouri SMBs, including hardware, software licensing, and help desk coverage.',
    eyebrow: 'Managed IT',
    summary:
      'Day-to-day computer and network support that gets hardware, software, and users back to work quickly.',
    outcomes: [
      'Hardware issues diagnosed and resolved',
      'Software licensing kept current',
      'Help desk access for employee issues',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Keep the workday moving',
        body: 'Downtime hits revenue and morale. Comprehensive support covers the computers, network, and user issues that stall a small or mid-sized Missouri business.',
      },
      {
        heading: 'Hardware, software, and people',
        body: 'Technicians diagnose failing hardware, keep licensing in order, and give employees a help desk when a problem is bigger than the office go-to person can solve.',
      },
    ],
  },
  {
    slug: 'managed-it-services/24-7-help-desk',
    title: '24/7 Help Desk',
    seoTitle: '24/7 Help Desk Support | Springfield, MO | ALTEC Solutions',
    description:
      '24/7/365 help desk support for Springfield businesses, with remote assistance for Microsoft, Apple, and Linux systems.',
    eyebrow: 'Managed IT',
    summary:
      'A live support path any hour of the day, so a broken laptop or line-of-business app does not wait until morning.',
    outcomes: [
      '24/7/365 technician access',
      'Secure remote support',
      'Help for Microsoft, Apple, and Linux',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Real-time help when work cannot wait',
        body: 'Employees can reach certified technicians around the clock. Remote tools let the team resolve many issues without an on-site visit, which shortens downtime.',
      },
      {
        heading: 'Built for business endpoints',
        body: 'The help desk covers call resolution, remote access, tiered support, and the everyday hardware and software problems that stall staff.',
      },
    ],
  },
  {
    slug: 'managed-it-services/professional-server-support',
    title: 'Professional Server Support',
    seoTitle: 'Server Support Services | Springfield, MO | ALTEC Solutions',
    description:
      'Flat-rate server monitoring, maintenance, and remediation for on-premise, colocated, and virtual servers.',
    eyebrow: 'Managed IT',
    summary:
      'Keep the servers at the center of the business watched, patched, and recoverable, without per-incident billing.',
    outcomes: [
      '24/7 monitoring and faster incident response',
      'Support for physical and virtual servers',
      'Flat monthly rate instead of break-fix invoices',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Servers stay available',
        body: 'ALTEC monitors and manages servers so issues are seen quickly and handled before they become a company-wide outage. Coverage is available for systems you host, colocate, or run in the cloud.',
      },
      {
        heading: 'Planning as well as break-fix',
        body: 'When the environment needs to grow, we assess the current infrastructure and recommend changes that fit current and future needs.',
      },
    ],
  },
  {
    slug: 'managed-it-services/infrastructure-support-services',
    title: 'Infrastructure Support',
    seoTitle: 'IT Infrastructure Support | Springfield, MO | ALTEC Solutions',
    description:
      'Server room, rack, power backup, and cabling support for Springfield businesses building a reliable IT infrastructure.',
    eyebrow: 'Managed IT',
    summary:
      'The physical side of IT: server rooms, racks, battery backup, and cabling that stay maintainable as the office grows.',
    outcomes: [
      'Cleaner, safer server and rack layouts',
      'Power protection for critical hardware',
      'Cabling that is easier to support later',
    ],
    parent: { href: '/it-services/managed-it-services', label: 'Managed IT Services' },
    sections: [
      {
        heading: 'Infrastructure that can be maintained',
        body: 'A reliable environment needs more than software. We help plan server rooms, racks, UPS protection, and cable management so technicians can work quickly and hardware stays protected.',
      },
    ],
  },
  {
    slug: 'security-services',
    title: 'Cybersecurity Services',
    seoTitle: 'Cybersecurity Services | Springfield, MO | ALTEC Solutions',
    description:
      'Business cybersecurity for Springfield SMBs: network security, spam protection, content filtering, and practical security operations.',
    eyebrow: 'IT Services',
    summary:
      'Layered security that protects workstations, email, and the network without making everyday work harder.',
    outcomes: [
      'Fewer malware and phishing incidents',
      'Cleaner email and web traffic',
      'Security maintained as part of managed IT',
    ],
    sections: [
      {
        heading: 'Security that belongs in daily operations',
        body: 'Updates, endpoint protection, spam filtering, and network controls work best when someone is watching them. ALTEC folds those controls into ongoing support so patches and alerts do not sit unnoticed.',
      },
      {
        heading: 'Practical coverage for SMBs',
        body: 'Network security, unified threat management, content filtering, spam protection, email encryption, and related controls help Missouri businesses reduce the most common ways attackers get in.',
      },
    ],
  },
  {
    slug: 'security-services/network-security',
    title: 'Network Security',
    seoTitle: 'Network Security | Springfield, MO | ALTEC Solutions',
    description:
      'Network security services for Springfield businesses, including monitoring, threat management, and protected access.',
    eyebrow: 'Cybersecurity',
    summary:
      'Protect the network your staff, servers, and cloud apps share, with controls that are monitored instead of forgotten.',
    outcomes: [
      'Stronger perimeter and access controls',
      'Faster response to suspicious activity',
      'Security aligned with managed IT support',
    ],
    parent: { href: '/it-services/security-services', label: 'Cybersecurity Services' },
    sections: [
      {
        heading: 'Keep the network boring, in a good way',
        body: 'Most SMB incidents start with an unpatched system, a weak remote-access path, or a user clicking the wrong message. Network security closes those gaps and keeps watch after the tools are in place.',
      },
    ],
  },
  {
    slug: 'security-services/spam-protection',
    title: 'Spam Protection',
    seoTitle: 'Spam Protection | Springfield, MO | ALTEC Solutions',
    description:
      'Business spam and email threat protection for Springfield organizations that need cleaner, safer inboxes.',
    eyebrow: 'Cybersecurity',
    summary:
      'Stop junk and malicious mail before it reaches staff, so phishing has fewer chances to land.',
    outcomes: [
      'Less spam in employee inboxes',
      'Fewer phishing messages reaching users',
      'Email protection managed with the rest of IT',
    ],
    parent: { href: '/it-services/security-services', label: 'Cybersecurity Services' },
    sections: [
      {
        heading: 'Email is still the easy way in',
        body: 'Spam protection filters unwanted and dangerous mail before it becomes a help desk ticket or a security incident. It is a small control with an outsized effect on daily productivity.',
      },
    ],
  },
  {
    slug: 'cloud-computing-services',
    title: 'Cloud IT Solutions',
    seoTitle: 'Cloud IT Solutions | Springfield, MO | ALTEC Solutions',
    description:
      'Cloud IT services for Springfield businesses, including hosted email, backup, Microsoft 365, and practical cloud migration help.',
    eyebrow: 'IT Services',
    summary:
      'Move the right workloads to the cloud, keep them supported, and avoid paying for tools nobody is managing.',
    outcomes: [
      'Hosted email and productivity platforms',
      'Cloud backup and file access',
      'A local team accountable for the result',
    ],
    sections: [
      {
        heading: 'Cloud that still needs an owner',
        body: 'Microsoft 365, hosted servers, backup, and file sharing only help if accounts, security, and recovery are maintained. ALTEC plans and supports those services for Missouri businesses.',
      },
    ],
  },
  {
    slug: 'cloud-computing-services/cloud-it-solutions',
    title: 'Cloud IT Solutions',
    seoTitle: 'Cloud Computing Services | Springfield, MO | ALTEC Solutions',
    description:
      'Cloud computing support for Springfield SMBs, from hosted productivity tools to backup and remote access.',
    eyebrow: 'Cloud',
    summary:
      'Use cloud services for email, files, and line-of-business apps without losing local support.',
    outcomes: [
      'Access from the office or the road',
      'Backup that can actually be restored',
      'Licensing and security kept in order',
    ],
    parent: { href: '/it-services/cloud-computing-services', label: 'Cloud IT Solutions' },
    sections: [
      {
        heading: 'Practical cloud for growing teams',
        body: 'We help businesses choose, migrate, and support cloud tools that fit how they already work, then keep those services patched, backed up, and recoverable.',
      },
    ],
  },
  {
    slug: 'data-services/backup-disaster-recovery',
    title: 'Backup & Disaster Recovery',
    seoTitle: 'Business Continuity and Backup | Springfield, MO | ALTEC Solutions',
    description:
      'Backup and disaster recovery for Springfield businesses that need recoverable data and a plan when systems fail.',
    eyebrow: 'Data Services',
    summary:
      'Backups only matter if they restore. We help businesses protect data and recover when hardware, ransomware, or mistakes hit.',
    outcomes: [
      'Protected files, servers, and cloud data',
      'A recovery path before an incident',
      'Continuity planning tied to real systems',
    ],
    sections: [
      {
        heading: 'Plan the restore, not just the backup job',
        body: 'Business continuity starts with knowing what must come back first and proving the backups work. ALTEC helps Springfield businesses put that protection in place and keep it monitored.',
      },
    ],
  },
  {
    slug: 'industry-specific',
    title: 'Industry IT Support',
    seoTitle: 'Industry-Specific IT Support | Springfield, MO | ALTEC Solutions',
    description:
      'IT support for Springfield-area finance, education, manufacturing, healthcare, and other organizations with industry-specific needs.',
    eyebrow: 'IT Services',
    summary:
      'Managed IT shaped around how your industry actually works, from uptime needs to compliance pressure.',
    outcomes: [
      'Support that matches industry workflows',
      'Security and backup expectations made practical',
      'A local team that already knows SMB constraints',
    ],
    sections: [
      {
        heading: 'Different businesses, same need for uptime',
        body: 'Accounting offices, schools, manufacturers, clinics, and professional firms all depend on technology, but the applications and risks differ. ALTEC supports those environments with the same flat-rate, proactive model.',
      },
    ],
  },
  {
    slug: 'industry-specific/it-for-accountants',
    title: 'IT for Accounting Firms',
    seoTitle: 'IT for Accountants | Springfield, MO | ALTEC Solutions',
    description:
      'Managed IT for Springfield accounting and finance offices that need secure, reliable systems during busy season.',
    eyebrow: 'Industries',
    summary:
      'Keep tax and accounting systems available, backed up, and protected when the calendar is least forgiving.',
    outcomes: [
      'Uptime during filing deadlines',
      'Secure access to financial data',
      'Support that understands office workflows',
    ],
    parent: { href: '/it-services/industry-specific', label: 'Industry IT Support' },
    sections: [
      {
        heading: 'Busy season is a bad time for downtime',
        body: 'Accounting firms need stable workstations, secure file access, and backups that restore. ALTEC supports those environments with proactive monitoring and a help desk that can move quickly.',
      },
    ],
  },
  {
    slug: 'industry-specific/it-for-education',
    title: 'IT for Education',
    seoTitle: 'IT for Education | Springfield, MO | ALTEC Solutions',
    description:
      'IT support for Springfield-area schools and education organizations that need reliable classrooms and protected student systems.',
    eyebrow: 'Industries',
    summary:
      'Help educators and staff stay online, with support for the devices, networks, and accounts a school day depends on.',
    outcomes: [
      'Classroom and staff technology support',
      'Network reliability during the school day',
      'Security appropriate for education environments',
    ],
    parent: { href: '/it-services/industry-specific', label: 'Industry IT Support' },
    sections: [
      {
        heading: 'Technology should stay out of the lesson',
        body: 'Education teams need working devices, stable connectivity, and fast help when something fails. ALTEC supports those environments without pulling staff into IT troubleshooting.',
      },
    ],
  },
  {
    slug: 'industry-specific/manufacturing-it',
    title: 'Manufacturing IT',
    seoTitle: 'Manufacturing IT Support | Springfield, MO | ALTEC Solutions',
    description:
      'IT support for Springfield-area manufacturers that need reliable networks, workstations, and production-adjacent systems.',
    eyebrow: 'Industries',
    summary:
      'Keep plant and office systems running, with support that treats downtime as a production problem.',
    outcomes: [
      'Support for office and plant-adjacent systems',
      'Network reliability for daily operations',
      'Backup and recovery for critical data',
    ],
    parent: { href: '/it-services/industry-specific', label: 'Industry IT Support' },
    sections: [
      {
        heading: 'When systems stop, production feels it',
        body: 'Manufacturers need dependable networks, workstations, and recovery plans. ALTEC provides proactive monitoring and support so technology issues do not become missed shipments.',
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(servicePages.map((page) => [page.slug, page]));

export const featuredServices = [
  {
    href: '/it-services/managed-it-services',
    title: 'Managed IT',
    body: 'Flat-rate monitoring, maintenance, and support so problems are handled before they become downtime.',
  },
  {
    href: '/it-services/security-services',
    title: 'Cybersecurity',
    body: 'Practical protection for email, endpoints, and the network, maintained as part of daily operations.',
  },
  {
    href: '/it-services/cloud-computing-services',
    title: 'Cloud IT',
    body: 'Hosted email, files, backup, and productivity tools with a local team still accountable for support.',
  },
  {
    href: '/it-services/managed-it-services/24-7-help-desk',
    title: '24/7 Help Desk',
    body: 'A live technician path for employees, including remote support when a machine or app fails.',
  },
  {
    href: '/it-services/data-services/backup-disaster-recovery',
    title: 'Backup & Recovery',
    body: 'Protected data and a restore plan for hardware failure, ransomware, and accidental deletion.',
  },
  {
    href: '/it-services/managed-it-services/co-managed-it',
    title: 'Co-Managed IT',
    body: 'Extra capacity for internal IT teams that need coverage without another full-time hire.',
  },
];
