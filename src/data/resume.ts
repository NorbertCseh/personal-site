export type ResumeLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type SkillGroup = {
  name: string;
  skills: string;
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export type LinkEntry = {
  title: string;
  url: string;
  description: string;
  external: boolean;
};

export const resume = {
  name: 'Norbert István Cseh',
  title: 'Senior Software Development Engineer in Test (SDET)',
  image: {
    src: '/profile.webp',
    alt: 'Norbert István Cseh',
  },
  contact: [
    { label: 'norbertcseh@proton.me', href: 'mailto:norbertcseh@proton.me' },
    { label: 'www.ncseh.hu', href: 'https://www.ncseh.hu', external: true },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/norbertistvancseh/',
      external: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/NorbertCseh',
      external: true,
    },
  ] satisfies ResumeLink[],
  location: 'Budapest, Hungary',
  badge: {
    src: 'https://tryhackme.com/api/v2/badges/public-profile?userPublicId=997703',
    title: 'TryHackMe public profile badge',
  },
  sections: {
    about: {
      id: 'about',
      title: 'About Me',
      content:
        'Senior SDET with 8+ years of experience breaking software on purpose, and building the frameworks that make it repeatable. I specialize in TypeScript-based test automation with Playwright and WebdriverIO, integrated into CI/CD pipelines, and I led the framework migration that eliminated our oldest, most fragile dependencies. I use AI tooling daily for test authoring, code generation, and documentation, and I have brought those workflows to my whole team. I mentor colleagues and act as the go-to owner of the automation framework, with a track record of making testing faster, more stable, and easier to maintain.',
    },
    experience: {
      id: 'experience',
      title: 'Experience',
      entries: [
        {
          role: 'Senior Software Development Engineer in Test',
          company: 'GoTo (formerly LogMeIn)',
          period: 'Jan 2021 – Present',
          highlights: [
            'Develop and maintain automated web and API test suites in TypeScript, integrated into GitHub Actions CI/CD pipelines with cross-browser execution via BrowserStack',
            'Built a dedicated Playwright-based API automation repository for the core product, complementing the existing UI automation suite',
            'Led the migration of the UI automation framework from WebdriverIO v7 to v9, eliminating outdated, fragile dependencies and significantly reducing maintenance overhead',
            'Reduced the flaky test rate by 40% through ongoing stabilization and optimization of the suite',
            'Cut average CI pipeline runtime from 60 to 20 minutes by sharding the test suite',
            'Introduced AI-assisted test authoring workflows across the team, speeding up test creation and documentation',
            'Mentor new colleagues joining the team and act as the go-to contact for the automation framework, supporting internal customers',
            'Manage test cases and traceability in TestRail; track defects and sprint work in Jira',
          ],
        },
        {
          role: 'Quality Assurance Engineer',
          company: 'KPMG',
          period: 'Apr 2020 – Jan 2021',
          highlights: [
            'Automated end-to-end tests for a green-field corporate tax calculation platform using C# and Selenium',
            'Built the initial automation suite from scratch for a system processing uploaded company data with background tax computation',
          ],
        },
        {
          role: 'Test Engineer',
          company: 'Circeo',
          period: 'Nov 2018 – Mar 2020',
          highlights: [
            'Tested a modular banking platform orchestrating customer-facing processes, from registration through to successful loan disbursement',
            'Performed manual and automated testing of web applications using Java and Selenium',
            'Provided first-level support and worked closely with banking customers',
          ],
        },
      ] satisfies Experience[],
    },
    skills: {
      id: 'skills',
      title: 'Skills',
      groups: [
        { name: 'Languages', skills: 'TypeScript, Java, C#, SQL' },
        {
          name: 'Test Automation',
          skills: 'Playwright (API & UI), WebdriverIO, Selenium',
        },
        {
          name: 'Tools & Platforms',
          skills: 'GitHub Actions, BrowserStack, TestRail, Jira, Git',
        },
        {
          name: 'AI',
          skills:
            'AI-assisted test development, agentic workflows, code generation, technical documentation',
        },
      ] satisfies SkillGroup[],
    },
    education: {
      id: 'education',
      title: 'Education',
      entries: [
        {
          degree:
            'BProf in Computer Science Operational Engineering (BSc equivalent)',
          institution: 'Kodolányi János University',
          period: '2026 – 2029 (expected)',
        },
      ] satisfies Education[],
    },
    writing: {
      id: 'writing',
      title: 'Writing',
      entries: [
        {
          title:
            'Lessons from migrating our UI test framework from WebdriverIO v7 to v9',
          url: '/writing/wdio-v7-to-v9-migration',
          description:
            'Dependency risk, incremental change, and cross-browser validation — what I learned leading a framework migration.',
          external: false,
        },
      ] satisfies LinkEntry[],
    },
    projects: {
      id: 'projects',
      title: 'Projects',
      entries: [
        {
          title: 'flaky-test-radar',
          url: 'https://github.com/NorbertCseh/flaky-test-radar',
          description:
            'Open-source CLI that ranks tests by flakiness across CI runs — Playwright JSON reports in, markdown out.',
          external: true,
        },
      ] satisfies LinkEntry[],
    },
  },
} as const;

export type Resume = typeof resume;
