import type { ProfessionResumeDataset } from './types';

export const PROFESSION_SEEDS_EN: ProfessionResumeDataset = {
  softwareEngineer: {
    personalDetails: { firstName: 'Emily', lastName: 'Carter', jobTitle: 'Software Engineer' },
    contactInformation: {
      email: 'emily.carter@example.com',
      phone: '(512) 555-0142',
      location: 'Austin, TX',
      linkedin: 'emilycarter',
      github: 'emilycarter',
    },
    summary:
      'Software engineer with six years of experience building web applications and APIs for e-commerce and payments teams. Focused on reliable TypeScript services, fast user interfaces, and pragmatic code reviews.',
    employmentHistory: [
      {
        position: 'Software Engineer',
        company: 'Brightcart',
        location: 'Austin, TX',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Built the checkout API in TypeScript and Node.js, handling 40,000 orders a day with 99.95% uptime.',
          'Cut product page load time by 35% by moving catalog rendering to the server and adding Redis caching.',
          'Mentored two junior engineers and reviewed 15+ pull requests per week across four services.',
        ],
      },
      {
        position: 'Software Developer',
        company: 'Lonestar Payments',
        location: 'Dallas, TX',
        startDate: '2019-06',
        endDate: '2022-02',
        bullets: [
          'Developed merchant dashboard features in React used daily by 8,000 small businesses.',
          'Expanded automated test coverage from 45% to 80%, cutting production regressions in half.',
          'Automated monthly billing exports, saving the finance team two full days each month.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        institution: 'Hill Country University',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'TypeScript', level: 'Expert' },
      { name: 'React', level: 'Advanced' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'PostgreSQL', level: 'Advanced' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'Docker', level: 'Intermediate' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
    ],
  },

  productManager: {
    personalDetails: { firstName: 'Daniel', lastName: 'Brooks', jobTitle: 'Product Manager' },
    contactInformation: {
      email: 'daniel.brooks@example.com',
      phone: '(415) 555-0183',
      location: 'Seattle, WA',
      linkedin: 'danielbrooks-pm',
    },
    summary:
      'Product manager with five years of experience leading B2B SaaS onboarding, billing, and workflow squads. Translates customer research and funnel data into clear roadmaps that lift activation and retention.',
    employmentHistory: [
      {
        position: 'Product Manager',
        company: 'Northstar Workspaces',
        location: 'Seattle, WA',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Redesigned self-serve onboarding with design and engineering, lifting 14-day activation from 29% to 44%.',
          'Launched usage-based team plans that added $1.4M in net-new annual recurring revenue in nine months.',
          'Ran 45+ customer discovery interviews and aligned quarterly OKRs across two engineering squads.',
        ],
      },
      {
        position: 'Associate Product Manager',
        company: 'Harbor Cloud',
        location: 'Portland, OR',
        startDate: '2020-01',
        endDate: '2022-04',
        bullets: [
          'Owned the reporting and exports backlog for 12,000 active accounts, cutting export support tickets by 38%.',
          'Defined A/B experiments in Amplitude and SQL to prioritize roadmap bets with measurable impact.',
          'Partnered with sales and customer success to produce release notes and enablement guides.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Arts',
        field: 'Economics',
        institution: 'Pacific Northwest University',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Product Strategy', level: 'Expert' },
      { name: 'User Discovery', level: 'Advanced' },
      { name: 'SQL & Funnel Analytics', level: 'Advanced' },
      { name: 'Roadmap Prioritization', level: 'Expert' },
      { name: 'A/B Testing', level: 'Advanced' },
      { name: 'Jira & Linear', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  dataAnalyst: {
    personalDetails: { firstName: 'Hannah', lastName: 'Patel', jobTitle: 'Data Analyst' },
    contactInformation: {
      email: 'hannah.patel@example.com',
      phone: '(312) 555-0164',
      location: 'Chicago, IL',
      linkedin: 'hannahpatel-data',
    },
    summary:
      'Data analyst with four years of experience turning product, marketing, and revenue data into clear dashboards and executive recommendations. Strong in SQL, Python, and self-serve BI modeling.',
    employmentHistory: [
      {
        position: 'Data Analyst',
        company: 'Lakefront Commerce',
        location: 'Chicago, IL',
        startDate: '2022-08',
        current: true,
        bullets: [
          'Built executive Power BI and SQL dashboards tracking acquisition, retention, and margin across six channels.',
          'Identified a checkout drop-off segment whose fix recovered $420,000 in annual revenue.',
          'Automated weekly KPI reporting in Python, saving analysts 12 hours of manual spreadsheet work per week.',
        ],
      },
      {
        position: 'Junior Business Intelligence Analyst',
        company: 'Midwest Retail Group',
        location: 'Chicago, IL',
        startDate: '2020-07',
        endDate: '2022-07',
        bullets: [
          'Maintained standardized SQL views for 140 retail stores, improving forecast accuracy by 11%.',
          'Analyzed promotional lift across seasonal campaigns to guide a $2M quarterly marketing budget.',
          'Partnered with finance to reconcile order and refund tables with 99.9% accuracy.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Statistics',
        institution: 'University of Illinois at Chicago',
        startDate: '2016-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'SQL', level: 'Expert' },
      { name: 'Python', level: 'Advanced' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'Tableau', level: 'Advanced' },
      { name: 'Excel & Pivot Tables', level: 'Expert' },
      { name: 'Statistical Analysis', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  uxDesigner: {
    personalDetails: { firstName: 'Maya', lastName: 'Lin', jobTitle: 'UX/UI Designer' },
    contactInformation: {
      email: 'maya.lin@example.com',
      phone: '(646) 555-0191',
      location: 'New York, NY',
      linkedin: 'mayalin-ux',
      website: 'mayalin.example.com',
    },
    summary:
      'UX/UI designer with five years of experience shaping web and mobile products from research through shipped Figma systems. Combines usability testing with crisp visual hierarchy to simplify complex workflows.',
    employmentHistory: [
      {
        position: 'Senior Product Designer',
        company: 'Clearstep Health',
        location: 'New York, NY',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Redesigned appointment booking across mobile and desktop, increasing completion rate by 26%.',
          'Built and documented a 90-component Figma design system adopted by three product squads.',
          'Conducted bi-weekly moderated usability sessions with 60+ patients and clinic coordinators.',
        ],
      },
      {
        position: 'UX/UI Designer',
        company: 'Studio Foundry',
        location: 'Brooklyn, NY',
        startDate: '2019-09',
        endDate: '2022-03',
        bullets: [
          'Delivered end-to-end flows, interactive prototypes, and developer handoffs for 10 SaaS clients.',
          'Improved WCAG AA color contrast and keyboard navigation across client web apps.',
          'Partnered with front-end engineers to cut UI QA defects by 40% during sprint reviews.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Fine Arts',
        field: 'Interaction Design',
        institution: 'Hudson School of Design',
        startDate: '2015-09',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Figma', level: 'Expert' },
      { name: 'User Research', level: 'Advanced' },
      { name: 'Design Systems', level: 'Expert' },
      { name: 'Prototyping', level: 'Advanced' },
      { name: 'Accessibility (WCAG)', level: 'Advanced' },
      { name: 'Information Architecture', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  graphicDesigner: {
    personalDetails: { firstName: 'Olivia', lastName: 'Reed', jobTitle: 'Graphic Designer' },
    contactInformation: {
      email: 'olivia.reed@example.com',
      phone: '(323) 555-0129',
      location: 'Los Angeles, CA',
      linkedin: 'oliviareed-design',
      website: 'oliviareed.example.com',
    },
    summary:
      'Graphic designer with five years of experience crafting brand identities, packaging, and digital campaign systems. Balances typography and storytelling with fast, print-ready production.',
    employmentHistory: [
      {
        position: 'Graphic Designer',
        company: 'Sunbeam Consumer Brands',
        location: 'Los Angeles, CA',
        startDate: '2021-10',
        current: true,
        bullets: [
          'Led visual rebrands and packaging launches for four retail product lines stocked in 1,200 stores.',
          'Produced paid social and email creative templates that lifted campaign click-through rate by 22%.',
          'Managed print proofs and vendor specs across 30+ seasonal catalog and trade-show deliverables.',
        ],
      },
      {
        position: 'Junior Graphic Designer',
        company: 'Coastline Creative Agency',
        location: 'Santa Monica, CA',
        startDate: '2019-07',
        endDate: '2021-09',
        bullets: [
          'Designed pitch decks, brand guidelines, and web banners for 15 hospitality and lifestyle clients.',
          'Standardized Adobe asset libraries, cutting revision turnaround time by 30%.',
          'Retouched product photography and prepared CMYK and RGB deliverables for print and web.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Arts',
        field: 'Graphic Design',
        institution: 'California State University, Long Beach',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Adobe Illustrator', level: 'Expert' },
      { name: 'Adobe Photoshop', level: 'Expert' },
      { name: 'Adobe InDesign', level: 'Advanced' },
      { name: 'Brand Identity', level: 'Advanced' },
      { name: 'Typography & Layout', level: 'Expert' },
      { name: 'Figma', level: 'Intermediate' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  projectManager: {
    personalDetails: { firstName: 'Marcus', lastName: 'Bennett', jobTitle: 'Project Manager' },
    contactInformation: {
      email: 'marcus.bennett@example.com',
      phone: '(404) 555-0158',
      location: 'Atlanta, GA',
      linkedin: 'marcusbennett-pmp',
    },
    summary:
      'PMP-certified project manager with six years of experience delivering cross-functional software, compliance, and operations initiatives on time and within budget.',
    employmentHistory: [
      {
        position: 'Project Manager',
        company: 'Piedmont Systems',
        location: 'Atlanta, GA',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Delivered 14 enterprise client implementations worth $4.5M total with a 96% on-time rate.',
          'Introduced weekly risk and dependency reviews that reduced late scope escalations by 40%.',
          'Managed vendor contracts, resource forecasts, and executive status reporting across five teams.',
        ],
      },
      {
        position: 'Project Coordinator',
        company: 'Summit Consulting Group',
        location: 'Charlotte, NC',
        startDate: '2019-04',
        endDate: '2021-12',
        bullets: [
          'Coordinated schedules, milestones, and budgets for eight concurrent ERP migration workstreams.',
          'Built standardized Jira and Asana templates that cut project kickoff prep from five days to one.',
          'Facilitated sprint ceremonies and retrospective action tracking for 25 team members.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Business Administration',
        field: 'Management',
        institution: 'Georgia State University',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Project Planning', level: 'Expert' },
      { name: 'Agile & Scrum', level: 'Advanced' },
      { name: 'Budget & Risk Management', level: 'Advanced' },
      { name: 'Stakeholder Communication', level: 'Expert' },
      { name: 'Jira & Asana', level: 'Advanced' },
      { name: 'Process Improvement', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  accountant: {
    personalDetails: { firstName: 'Claire', lastName: 'Mitchell', jobTitle: 'Accountant' },
    contactInformation: {
      email: 'claire.mitchell@example.com',
      phone: '(617) 555-0137',
      location: 'Boston, MA',
      linkedin: 'clairemitchell-cpa',
    },
    summary:
      'Detail-oriented accountant with six years of experience managing month-end close, general ledger reconciliations, and GAAP financial reporting for multi-entity businesses.',
    employmentHistory: [
      {
        position: 'Senior Accountant',
        company: 'Beacon Industrial Supply',
        location: 'Boston, MA',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Shortened monthly close from nine business days to five by standardizing journal entry checklists.',
          'Reconciled $18M in monthly accounts payable, receivables, and intercompany balances with zero audit findings.',
          'Prepared quarterly financial statements and supporting schedules for external CPA auditors.',
        ],
      },
      {
        position: 'Staff Accountant',
        company: 'Harborview Advisory LLP',
        location: 'Boston, MA',
        startDate: '2019-07',
        endDate: '2022-01',
        bullets: [
          'Managed bookkeeping, payroll entries, and sales tax filings for a portfolio of 22 small-business clients.',
          'Identified $65,000 in duplicate vendor charges through quarterly general ledger reviews.',
          'Migrated 12 client ledgers to QuickBooks Online with full historical reconciliation.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Accounting',
        institution: 'Massachusetts Bay University',
        startDate: '2015-09',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'GAAP Financial Reporting', level: 'Expert' },
      { name: 'Month-End Close', level: 'Expert' },
      { name: 'Account Reconciliation', level: 'Expert' },
      { name: 'QuickBooks & NetSuite', level: 'Advanced' },
      { name: 'Tax Compliance', level: 'Advanced' },
      { name: 'Microsoft Excel', level: 'Expert' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  financialAnalyst: {
    personalDetails: { firstName: 'Nathan', lastName: 'Foster', jobTitle: 'Financial Analyst' },
    contactInformation: {
      email: 'nathan.foster@example.com',
      phone: '(303) 555-0148',
      location: 'Denver, CO',
      linkedin: 'nathanfoster-finance',
    },
    summary:
      'Financial analyst with five years of experience in FP&A, three-statement modeling, and executive variance analysis. Helps leadership teams allocate capital and forecast growth with clarity.',
    employmentHistory: [
      {
        position: 'Senior Financial Analyst',
        company: 'Front Range Software',
        location: 'Denver, CO',
        startDate: '2022-06',
        current: true,
        bullets: [
          'Owned the $45M annual operating budget and rolling 12-month cash flow forecast across six departments.',
          'Built SaaS unit-economics and cohort models that guided pricing adjustments, raising gross margin by 3.2 points.',
          'Delivered monthly board packages analyzing budget-to-actual variances and headcount plans.',
        ],
      },
      {
        position: 'Financial Analyst',
        company: 'Alpine Logistics Corp',
        location: 'Denver, CO',
        startDate: '2020-02',
        endDate: '2022-05',
        bullets: [
          'Evaluated capital expenditure proposals totaling $12M using NPV, IRR, and payback sensitivity models.',
          'Automated regional P&L reporting in Excel and Power BI, cutting preparation time by 50%.',
          'Partnered with procurement to model carrier contracts that saved $380,000 annually.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Finance',
        institution: 'University of Colorado Denver',
        startDate: '2016-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'FP&A & Budgeting', level: 'Expert' },
      { name: 'Financial Modeling', level: 'Expert' },
      { name: 'Variance Analysis', level: 'Advanced' },
      { name: 'Excel & VBA', level: 'Expert' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'SQL', level: 'Intermediate' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  humanResources: {
    personalDetails: {
      firstName: 'Lauren',
      lastName: 'Hayes',
      jobTitle: 'Human Resources Specialist',
    },
    contactInformation: {
      email: 'lauren.hayes@example.com',
      phone: '(612) 555-0172',
      location: 'Minneapolis, MN',
      linkedin: 'laurenhayes-hr',
    },
    summary:
      'Human resources specialist with five years of experience spanning full-cycle recruiting, employee onboarding, benefits administration, and people operations for growing teams.',
    employmentHistory: [
      {
        position: 'Human Resources Specialist',
        company: 'Northwoods Tech',
        location: 'Minneapolis, MN',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Managed full-cycle hiring for 65+ roles per year, reducing average time-to-fill from 48 to 31 days.',
          'Redesigned 30-60-90 day onboarding checklists, lifting new-hire 90-day satisfaction scores to 94%.',
          'Administered HRIS records, leave compliance, and annual benefits enrollment for 240 employees.',
        ],
      },
      {
        position: 'HR Coordinator',
        company: 'Twin Cities Healthcare Partners',
        location: 'Saint Paul, MN',
        startDate: '2019-08',
        endDate: '2022-02',
        bullets: [
          'Scheduled 400+ candidate interviews and maintained accurate ATS pipelines in Greenhouse.',
          'Resolved day-to-day employee inquiries on payroll, PTO, and policy guidelines within 24 hours.',
          'Coordinated semi-annual performance review cycles with 98% on-time manager completion.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Arts',
        field: 'Human Resource Management',
        institution: 'University of Minnesota',
        startDate: '2015-09',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Full-Cycle Recruiting', level: 'Expert' },
      { name: 'Employee Onboarding', level: 'Expert' },
      { name: 'HRIS (Workday & BambooHR)', level: 'Advanced' },
      { name: 'Benefits Administration', level: 'Advanced' },
      { name: 'Employee Relations', level: 'Advanced' },
      { name: 'Labor Compliance', level: 'Intermediate' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  digitalMarketing: {
    personalDetails: {
      firstName: 'Chloe',
      lastName: 'Morales',
      jobTitle: 'Digital Marketing Specialist',
    },
    contactInformation: {
      email: 'chloe.morales@example.com',
      phone: '(305) 555-0194',
      location: 'Miami, FL',
      linkedin: 'chloemorales-mkt',
    },
    summary:
      'Digital marketing specialist with five years of experience scaling paid acquisition, SEO, and lifecycle email programs for consumer and SaaS brands.',
    employmentHistory: [
      {
        position: 'Digital Marketing Specialist',
        company: 'Coral Coast Apparel',
        location: 'Miami, FL',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Managed $600,000 in annual Google Ads and Meta campaigns, improving return on ad spend from 2.8x to 4.1x.',
          'Grew non-branded organic search traffic by 78% year over year through technical SEO and landing page refreshes.',
          'Built automated Klaviyo welcome and cart-recovery flows that generated 24% of monthly e-commerce revenue.',
        ],
      },
      {
        position: 'Marketing Coordinator',
        company: 'Bayside Digital Agency',
        location: 'Miami, FL',
        startDate: '2019-10',
        endDate: '2022-03',
        bullets: [
          'Ran A/B landing page tests across 12 client accounts, lifting average lead conversion rate by 19%.',
          'Tracked multi-channel attribution in GA4 and Looker Studio for weekly client reporting.',
          'Collaborated with copywriters and designers to launch 40+ seasonal promotional campaigns.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Marketing',
        institution: 'Florida International University',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Google Ads & Meta Ads', level: 'Expert' },
      { name: 'SEO & Content Strategy', level: 'Advanced' },
      { name: 'Google Analytics 4', level: 'Advanced' },
      { name: 'Email Lifecycle Marketing', level: 'Advanced' },
      { name: 'Conversion Optimization', level: 'Advanced' },
      { name: 'Looker Studio', level: 'Intermediate' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Fluent' },
    ],
  },

  salesRepresentative: {
    personalDetails: { firstName: 'Jordan', lastName: 'Blake', jobTitle: 'Sales Representative' },
    contactInformation: {
      email: 'jordan.blake@example.com',
      phone: '(720) 555-0115',
      location: 'Denver, CO',
      linkedin: 'jordanblake-sales',
    },
    summary:
      'Consultative B2B sales representative with five years of experience managing full-cycle pipelines, closing mid-market contracts, and consistently exceeding quarterly revenue targets.',
    employmentHistory: [
      {
        position: 'Account Executive',
        company: 'CloudLedger Solutions',
        location: 'Denver, CO',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Exceeded annual quota for three consecutive years (118% average attainment), closing $1.2M in new ARR.',
          'Shortened average deal cycle from 54 to 36 days through structured discovery and mutual action plans.',
          'Built a referral program with existing customers that sourced 22% of qualified quarterly pipeline.',
        ],
      },
      {
        position: 'Sales Development Representative',
        company: 'Clearpath Logistics Tech',
        location: 'Boulder, CO',
        startDate: '2019-09',
        endDate: '2021-12',
        bullets: [
          'Booked 35+ qualified enterprise demos per quarter via outbound sequences and targeted account research.',
          'Maintained clean Salesforce pipeline hygiene and achieved a 74% demo-to-opportunity conversion rate.',
          'Trained four newly hired SDRs on cold-call discovery frameworks and objection handling.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Business Administration',
        institution: 'Colorado State University',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'B2B Full-Cycle Sales', level: 'Expert' },
      { name: 'Pipeline Generation', level: 'Expert' },
      { name: 'Negotiation & Closing', level: 'Advanced' },
      { name: 'Salesforce & HubSpot', level: 'Advanced' },
      { name: 'Consultative Discovery', level: 'Expert' },
      { name: 'Forecasting', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  customerSuccess: {
    personalDetails: {
      firstName: 'Rachel',
      lastName: 'Morgan',
      jobTitle: 'Customer Success Manager',
    },
    contactInformation: {
      email: 'rachel.morgan@example.com',
      phone: '(512) 555-0188',
      location: 'Austin, TX',
      linkedin: 'rachelmorgan-cs',
    },
    summary:
      'Customer success manager with six years in B2B software, managing high-volume small-business and mid-market portfolios from onboarding through renewal and expansion.',
    employmentHistory: [
      {
        position: 'Customer Success Manager',
        company: 'Bookwell Software',
        location: 'Austin, TX',
        startDate: '2021-03',
        current: true,
        bullets: [
          'Managed a book of 120 B2B accounts in HubSpot, maintaining 94% gross retention and 112% net revenue retention.',
          'Ran structured onboarding for 40+ new accounts per quarter, cutting time-to-first-value by 30%.',
          'Built monthly churn and health-score reports that flagged at-risk accounts 60 days ahead of renewal.',
        ],
      },
      {
        position: 'Account Specialist',
        company: 'Fieldnote Scheduling',
        location: 'Austin, TX',
        startDate: '2018-09',
        endDate: '2021-02',
        bullets: [
          'Led quarterly business reviews and training webinars for 85 small-business customers.',
          'Partnered with product teams to prioritize top customer requests, lifting NPS by 14 points.',
          'Identified upsell opportunities that generated $210,000 in annual expansion revenue.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Arts',
        field: 'Communication Studies',
        institution: 'University of Texas at Austin',
        startDate: '2014-08',
        endDate: '2018-05',
      },
    ],
    skills: [
      { name: 'Customer Onboarding', level: 'Expert' },
      { name: 'Renewals & Upsells', level: 'Expert' },
      { name: 'HubSpot & Salesforce', level: 'Advanced' },
      { name: 'Churn & Health Reporting', level: 'Advanced' },
      { name: 'Executive QBRs', level: 'Advanced' },
      { name: 'Cross-Functional Advocacy', level: 'Advanced' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
    ],
  },

  customerService: {
    personalDetails: {
      firstName: 'Taylor',
      lastName: 'Rivera',
      jobTitle: 'Customer Service Representative',
    },
    contactInformation: {
      email: 'taylor.rivera@example.com',
      phone: '(602) 555-0132',
      location: 'Phoenix, AZ',
      linkedin: 'taylorrivera-support',
    },
    summary:
      'Empathetic customer service specialist with four years of experience resolving high-volume chat, email, and phone inquiries with consistently high CSAT and first-contact resolution.',
    employmentHistory: [
      {
        position: 'Senior Customer Service Representative',
        company: 'Desert Home Goods',
        location: 'Phoenix, AZ',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Resolved 65+ daily customer tickets across Zendesk chat, email, and phone with a 97% CSAT score.',
          'Maintained an 86% first-contact resolution rate on billing, shipping, and warranty escalations.',
          'Authored 28 help-center articles that reduced repeat how-to inquiries by 21%.',
        ],
      },
      {
        position: 'Customer Support Associate',
        company: 'Clearview Telecom',
        location: 'Tempe, AZ',
        startDate: '2020-04',
        endDate: '2022-04',
        bullets: [
          'Guided customers through account setup and troubleshooting while keeping average handle time under 6 minutes.',
          'De-escalated complex billing disputes, saving 180+ at-risk customer accounts per year.',
          'Onboarded five new support associates through live call shadowing and QA coaching.',
        ],
      },
    ],
    education: [
      {
        degree: 'Associate of Arts',
        field: 'Business Communications',
        institution: 'Maricopa Community College',
        startDate: '2018-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'Omnichannel Support', level: 'Expert' },
      { name: 'Zendesk & Intercom', level: 'Advanced' },
      { name: 'De-Escalation', level: 'Expert' },
      { name: 'Knowledge Base Writing', level: 'Advanced' },
      { name: 'Order & Billing Systems', level: 'Advanced' },
      { name: 'QA & Coaching', level: 'Intermediate' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Fluent' },
    ],
  },

  nurse: {
    personalDetails: { firstName: 'Grace', lastName: 'Holloway', jobTitle: 'Registered Nurse' },
    contactInformation: {
      email: 'grace.holloway@example.com',
      phone: '(503) 555-0166',
      location: 'Portland, OR',
      linkedin: 'graceholloway-rn',
    },
    summary:
      'Compassionate registered nurse with six years of acute medical-surgical and outpatient care experience. Skilled in patient assessment, medication safety, Epic EHR charting, and family education.',
    employmentHistory: [
      {
        position: 'Registered Nurse — Medical-Surgical Unit',
        company: 'Willamette Valley Medical Center',
        location: 'Portland, OR',
        startDate: '2021-06',
        current: true,
        bullets: [
          'Managed care plans, IV therapy, and post-operative monitoring for 4–5 acute patients per 12-hour shift.',
          'Reduced medication charting errors by 24% after co-leading a barcode verification audit on the unit.',
          'Precepted six newly licensed nurses on clinical triage, discharge teaching, and Epic documentation.',
        ],
      },
      {
        position: 'Registered Nurse — Outpatient Clinic',
        company: 'Cascade Primary Health',
        location: 'Beaverton, OR',
        startDate: '2019-07',
        endDate: '2021-05',
        bullets: [
          'Triaged 30+ daily patient calls and in-person visits, prioritizing urgent symptoms with physicians.',
          'Administered immunizations, wound care, and chronic-disease follow-up plans for diverse age groups.',
          'Coordinated specialist referrals and lab follow-ups, raising preventive screening rates by 15%.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science in Nursing (BSN)',
        field: 'Nursing',
        institution: 'Oregon Health Sciences University',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Patient Assessment & Triage', level: 'Expert' },
      { name: 'Medication Administration', level: 'Expert' },
      { name: 'Epic EHR Documentation', level: 'Advanced' },
      { name: 'IV Therapy & Wound Care', level: 'Advanced' },
      { name: 'Patient & Family Education', level: 'Expert' },
      { name: 'BLS & ACLS Certified', level: 'Expert' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  medicalAssistant: {
    personalDetails: { firstName: 'Sofia', lastName: 'Alvarez', jobTitle: 'Medical Assistant' },
    contactInformation: {
      email: 'sofia.alvarez@example.com',
      phone: '(210) 555-0149',
      location: 'San Antonio, TX',
      linkedin: 'sofiaalvarez-cma',
    },
    summary:
      'Certified medical assistant with four years of experience supporting family medicine and specialty clinics. Combines accurate vital-sign intake and phlebotomy with warm front-office coordination.',
    employmentHistory: [
      {
        position: 'Certified Medical Assistant',
        company: 'Alamo Family Clinic',
        location: 'San Antonio, TX',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Roomed 35+ patients daily, recording vitals, medication lists, and chief complaints in Athenahealth EHR.',
          'Performed venipuncture, point-of-care lab tests, and EKG screenings while maintaining strict HIPAA compliance.',
          'Streamlined exam-room turnover and supply restocking, cutting average patient wait time by 18%.',
        ],
      },
      {
        position: 'Clinical Reception & Intake Assistant',
        company: 'Bexar Pediatrics Group',
        location: 'San Antonio, TX',
        startDate: '2020-06',
        endDate: '2022-01',
        bullets: [
          'Verified insurance eligibility, scheduled follow-ups, and processed prior authorizations for 200+ weekly visits.',
          'Assisted bilingual families in English and Spanish with intake forms and post-visit instructions.',
          'Reduced missed-appointment no-shows by 22% through structured reminder outreach.',
        ],
      },
    ],
    education: [
      {
        degree: 'Diploma',
        field: 'Clinical Medical Assisting',
        institution: 'San Antonio Allied Health Institute',
        startDate: '2019-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'Vital Signs & Patient Intake', level: 'Expert' },
      { name: 'Phlebotomy & EKG', level: 'Advanced' },
      { name: 'EHR Charting', level: 'Advanced' },
      { name: 'Insurance Verification', level: 'Advanced' },
      { name: 'HIPAA Compliance', level: 'Expert' },
      { name: 'Appointment Scheduling', level: 'Expert' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Native' },
    ],
  },

  teacher: {
    personalDetails: { firstName: 'Samuel', lastName: 'Grant', jobTitle: 'High School Teacher' },
    contactInformation: {
      email: 'samuel.grant@example.com',
      phone: '(919) 555-0124',
      location: 'Raleigh, NC',
      linkedin: 'samuelgrant-edu',
    },
    summary:
      'Licensed secondary educator with six years of experience designing engaging, standards-aligned curricula and differentiated instruction that lifts student literacy and exam readiness.',
    employmentHistory: [
      {
        position: 'English & Literature Teacher',
        company: 'Oakridge High School',
        location: 'Raleigh, NC',
        startDate: '2021-08',
        current: true,
        bullets: [
          'Taught five sections of 9th–11th grade English (135 students), raising state writing proficiency by 16%.',
          'Created differentiated reading workshops and IEP accommodations in partnership with learning specialists.',
          'Led the school writing lab and coordinated parent-teacher conferences with 95% family participation.',
        ],
      },
      {
        position: 'Middle School Language Arts Teacher',
        company: 'Wake Valley Academy',
        location: 'Cary, NC',
        startDate: '2019-08',
        endDate: '2021-06',
        bullets: [
          'Designed project-based units and formative rubrics aligned with state standards across 110 students.',
          'Integrated Google Classroom and digital reading portfolios to track weekly comprehension gains.',
          'Mentored the student debate club to two consecutive regional finals.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Arts',
        field: 'Secondary Education & English',
        institution: 'North Carolina State University',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Curriculum & Lesson Design', level: 'Expert' },
      { name: 'Classroom Management', level: 'Expert' },
      { name: 'Differentiated Instruction', level: 'Advanced' },
      { name: 'Formative Assessment', level: 'Advanced' },
      { name: 'Google Classroom & LMS', level: 'Advanced' },
      { name: 'Family Communication', level: 'Expert' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  administrativeAssistant: {
    personalDetails: {
      firstName: 'Megan',
      lastName: 'Walsh',
      jobTitle: 'Administrative Assistant',
    },
    contactInformation: {
      email: 'megan.walsh@example.com',
      phone: '(615) 555-0176',
      location: 'Nashville, TN',
      linkedin: 'meganwalsh-admin',
    },
    summary:
      'Organized administrative assistant with five years of experience supporting executive calendars, travel logistics, vendor billing, and smooth day-to-day office operations.',
    employmentHistory: [
      {
        position: 'Administrative Assistant',
        company: 'Cumberland Advisory Group',
        location: 'Nashville, TN',
        startDate: '2021-09',
        current: true,
        bullets: [
          'Managed complex calendars, travel bookings, and expense reports for three senior directors.',
          'Coordinated quarterly client meetings and 80-person company offsites under budget by 12%.',
          'Reorganized shared document folders and vendor contracts, cutting invoice lookup time in half.',
        ],
      },
      {
        position: 'Office Coordinator',
        company: 'Music City Legal Partners',
        location: 'Nashville, TN',
        startDate: '2019-05',
        endDate: '2021-08',
        bullets: [
          'Welcomed 40+ weekly visitors, routed client calls, and maintained reception and conference room schedules.',
          'Processed office supply orders and vendor invoices across a 45-person office with zero late payments.',
          'Prepared polished PowerPoint decks, meeting minutes, and Excel tracking logs.',
        ],
      },
    ],
    education: [
      {
        degree: 'Associate of Science',
        field: 'Office Administration',
        institution: 'Nashville State Community College',
        startDate: '2017-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Calendar & Travel Management', level: 'Expert' },
      { name: 'Microsoft 365 & Google Workspace', level: 'Expert' },
      { name: 'Expense & Invoice Tracking', level: 'Advanced' },
      { name: 'Event Coordination', level: 'Advanced' },
      { name: 'Document Organization', level: 'Expert' },
      { name: 'Client Reception', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  operationsManager: {
    personalDetails: { firstName: 'David', lastName: 'Keller', jobTitle: 'Operations Manager' },
    contactInformation: {
      email: 'david.keller@example.com',
      phone: '(214) 555-0151',
      location: 'Dallas, TX',
      linkedin: 'davidkeller-ops',
    },
    summary:
      'Operations manager with seven years of experience leading service and fulfillment teams, tightening SLAs, and cutting operating waste through Lean workflows and clear KPIs.',
    employmentHistory: [
      {
        position: 'Operations Manager',
        company: 'Redwood Regional Distribution',
        location: 'Dallas, TX',
        startDate: '2021-04',
        current: true,
        bullets: [
          'Led a 32-person operations team across two shifts, lifting on-time fulfillment from 91% to 98.4%.',
          'Renegotiated packaging and regional carrier contracts, reducing annual operating spend by $310,000.',
          'Implemented daily KPI huddles and Lean 5S standards, cutting order error rates by 34%.',
        ],
      },
      {
        position: 'Operations Supervisor',
        company: 'Metro Fleet Services',
        location: 'Fort Worth, TX',
        startDate: '2018-07',
        endDate: '2021-03',
        bullets: [
          'Supervised 18 dispatchers and technicians, improving preventive maintenance compliance to 96%.',
          'Built shift-scheduling templates that cut overtime hours by 19% during peak quarters.',
          'Trained team leads on safety audits, achieving 24 consecutive months with zero lost-time incidents.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Operations Management',
        institution: 'University of North Texas',
        startDate: '2014-08',
        endDate: '2018-05',
      },
    ],
    skills: [
      { name: 'Process Improvement (Lean)', level: 'Expert' },
      { name: 'Team Leadership', level: 'Expert' },
      { name: 'KPI & SLA Management', level: 'Expert' },
      { name: 'Budget & Vendor Negotiation', level: 'Advanced' },
      { name: 'Capacity Planning', level: 'Advanced' },
      { name: 'Safety & Compliance', level: 'Advanced' },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }],
  },

  logisticsCoordinator: {
    personalDetails: {
      firstName: 'Carlos',
      lastName: 'Mendoza',
      jobTitle: 'Logistics & Supply Chain Coordinator',
    },
    contactInformation: {
      email: 'carlos.mendoza@example.com',
      phone: '(713) 555-0182',
      location: 'Houston, TX',
      linkedin: 'carlosmendoza-scm',
    },
    summary:
      'Supply chain and logistics coordinator with five years of experience orchestrating domestic freight, warehouse inventory accuracy, and ERP order tracking across high-volume distribution centers.',
    employmentHistory: [
      {
        position: 'Logistics Coordinator',
        company: 'Gulf Coast Industrial Parts',
        location: 'Houston, TX',
        startDate: '2021-11',
        current: true,
        bullets: [
          'Coordinated 180+ weekly LTL and full-truckload shipments with 98% on-time delivery performance.',
          'Audited cycle counts in NetSuite ERP, raising warehouse inventory accuracy from 93% to 99.2%.',
          'Consolidated regional freight lanes with three carriers, cutting shipping costs by 14% year over year.',
        ],
      },
      {
        position: 'Shipping & Inventory Specialist',
        company: 'Bayport Manufacturing',
        location: 'Pasadena, TX',
        startDate: '2019-06',
        endDate: '2021-10',
        bullets: [
          'Prepared bills of lading, customs packing lists, and carrier schedules for domestic and export orders.',
          'Resolved damaged-freight claims and backorder expedites within 24 hours alongside purchasing.',
          'Maintained safety-stock alerts for 450 high-turn SKUs to prevent production line stoppages.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Business Administration',
        field: 'Supply Chain Management',
        institution: 'University of Houston',
        startDate: '2015-08',
        endDate: '2019-05',
      },
    ],
    skills: [
      { name: 'Freight & Carrier Coordination', level: 'Expert' },
      { name: 'Inventory Control', level: 'Expert' },
      { name: 'ERP & WMS (NetSuite, SAP)', level: 'Advanced' },
      { name: 'Import / Export Documentation', level: 'Advanced' },
      { name: 'Excel & Demand Planning', level: 'Advanced' },
      { name: 'Vendor Relations', level: 'Advanced' },
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Spanish', proficiency: 'Native' },
    ],
  },

  hospitalityManager: {
    personalDetails: {
      firstName: 'Elena',
      lastName: 'Rossi',
      jobTitle: 'Hospitality & Restaurant Manager',
    },
    contactInformation: {
      email: 'elena.rossi@example.com',
      phone: '(312) 555-0199',
      location: 'Chicago, IL',
      linkedin: 'elenarossi-hospitality',
    },
    summary:
      'Hospitality and restaurant manager with six years of experience leading dining-room and hotel guest operations, controlling food and labor costs, and building service teams that earn repeat guests.',
    employmentHistory: [
      {
        position: 'Restaurant General Manager',
        company: 'Hearth & Olive Bistro',
        location: 'Chicago, IL',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Managed a 28-person front- and back-of-house team generating $2.6M in annual dining and private-event sales.',
          'Reduced food and beverage waste by 4.5% through weekly inventory par levels and supplier bidding.',
          'Raised online guest review ratings from 4.3 to 4.8 stars by coaching staff on table pacing and service recovery.',
        ],
      },
      {
        position: 'Assistant Hotel Operations Manager',
        company: 'Riverwalk Boutique Hotel',
        location: 'Chicago, IL',
        startDate: '2019-05',
        endDate: '2021-12',
        bullets: [
          'Supervised front-desk, concierge, and banquet shifts across a 110-room property during peak occupancy.',
          'Coordinated 50+ corporate and wedding banquets per year with 98% post-event guest satisfaction.',
          'Balanced weekly staff scheduling in Toast and 7shifts to stay within a 27% labor-cost target.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Hospitality Management',
        institution: 'DePaul University',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Guest Experience & Service', level: 'Expert' },
      { name: 'Staff Scheduling & Training', level: 'Expert' },
      { name: 'Food & Labor Cost Control', level: 'Advanced' },
      { name: 'Event & Banquet Operations', level: 'Advanced' },
      { name: 'POS & PMS Systems', level: 'Advanced' },
      { name: 'Health & Safety Compliance', level: 'Expert' },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Italian', proficiency: 'Conversational' },
    ],
  },
};
