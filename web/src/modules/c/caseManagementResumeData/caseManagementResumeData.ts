/* Case-management route resume data. Independent of c/resumeData so this
   route's bundle only contains the employers, dates, and claims listed below.
   Shared roles keep the wording from the canonical resume. Month-and-year
   dates are used only where they are already specified for this page. */

export type CaseManagementSkill = { label: string; value: string };
export type CaseManagementEvent = {
  date: string;
  title: string;
  company: string;
  companyHref: string;
  bullets: string[];
};
export type CaseManagementFooterLink = { label: string; href: string };
export type CaseManagementResumeData = {
  header: { name: string; title: string; subtitle: string; nameHref: string };
  skills: CaseManagementSkill[];
  experience: CaseManagementEvent[];
  education: CaseManagementEvent[];
  certifications: CaseManagementSkill[];
  footer: CaseManagementFooterLink[];
};

export const caseManagementResumeData: CaseManagementResumeData = {
  header: {
    name: "Andrew Solomon",
    title: "Resume",
    subtitle: "Software Developer",
    nameHref: "https://www.linkedin.com/in/andrew-solomon-44550a24/",
  },
  skills: [
    {
      label: "Salesforce",
      value: "Experience Cloud, Flow, Apex, LWC, fflib, SOQL, SOSL, Trigger Frameworks, Async Apex, OmniStudio, 2GP Packages, Platform Events, Change Data Capture, Named Credentials, External Credentials, Query Plan, custom indexes, selective queries, large data volumes, data skew, Event Monitoring, HttpCalloutMock, Stub API",
    },
    { label: "Design", value: "Figma, SLDS 2, Design Tokens, IBM Carbon Design System" },
    { label: "AI", value: "OpenAI, Anthropic SDK, AI Agents, Harness Engineering, MCP" },
    { label: "Agent", value: "AWS Bedrock, AWS Bedrock AgentCore" },
    { label: "DevOps", value: "GitHub Actions, SonarQube, SFDX, Vercel, Jest, Playwright, Docker" },
    { label: "Frontend", value: "TypeScript, React, Next.js, Tailwind, GraphQL, ThreeJs, LWC" },
    {
      label: "Backend",
      value: "Node, Java, Java Spring Boot, Supabase, Cloudflare Workers, Vercel Functions, REST APIs, integration middleware, AWS S3, AWS DynamoDB",
    },
  ],
  experience: [
    {
      date: "Oct 2026 to Nov 2026",
      title: "Senior Salesforce Developer",
      company: "Cross Country Consulting via Vectr Solutions, Yoga Alliance",
      companyHref: "",
      bullets: [
        "Built Lightning Web Components and Apex for YAPortal, the Yoga Alliance Experience Cloud member portal, for credential applications, checkout, and billing. That work is 16 merged PRs, 8 new LWCs, and 4 new Apex controllers.",
        "Built the membership add-on and benefits on the payment page. The add-on is on by default, shows the member discount, and adds or removes the membership line item. Later linked credential benefits to the application.",
        "Added membership auto-renewal at checkout with a consent checkbox that records the member's legal acceptance. Limited controller access to the order's primary contact, with 100% controller coverage.",
        "Built the Logos & Trademarks experience with credential mark and logo downloads, and with certificate and ID-card PDFs generated client-side with jsPDF.",
        "Delivered invoice history on the Billing page. The history lists paid orders, and each row has a PDF invoice download.",
        "Fixed P1 and P2 defects in the application wizard, payment, and before-apply flows, and standardized on one shared loading spinner for the application.",
        "Wrote 7 Apex test classes with about 94 test methods.",
      ],
    },
    {
      date: "2023 to 2024",
      title: "Senior Salesforce Developer",
      company: "MagMutual",
      companyHref: "https://www.magmutual.com",
      bullets: [
        "Led development of a Lightning Web Components platform for 10,000+ healthcare professionals and raised user engagement by 30%.",
        "Architected an enterprise Git workflow system with GitHub Actions and cut deployment time by 40% for 5 development teams.",
        "Developed an Apex-backed real-time analytics dashboard that processes 1M+ daily transactions with 99.9% uptime.",
        "Implemented Apex and Jest testing suites with 95% code coverage and WCAG 2.1 compliance.",
        "Built a GraphQL-powered headless CMS integration and cut content update time by 60%.",
        "Designed a component library based on the IBM Carbon Design System and deployed it to 3 customer-facing applications.",
        "Built integrations between Salesforce and external systems through integration middleware.",
      ],
    },
    {
      date: "Apr 2022 to Jan 2023",
      title: "Senior Salesforce Developer",
      company: "Department of Veterans Affairs, PSIP",
      companyHref: "",
      bullets: [
        "Designed and delivered a Salesforce case management system for the Personnel Security & Investigations Program.",
        "Built an Experience Cloud portal where 10,000+ applicants submit forms and track case status.",
        "Architected queue-based sharing and case assignment for 500+ investigators.",
        "Implemented SSO and JIT provisioning in Apex, and Queueable permission set orchestration with resilient retry and error handling patterns.",
        "Hardened Apex document access and test coverage with Security.stripInaccessible(), CRUD and FLS checks, sharing enforcement, and persona-based testing patterns.",
      ],
    },
    {
      date: "May 2021 to Mar 2022",
      title: "Salesforce Developer",
      company: "Department of Veterans Affairs, VBA QMS",
      companyHref: "",
      bullets: [
        "Set criteria for choosing Flow or Apex, and resolved conflicts between automations with the Salesforce order of execution.",
        "Replaced custom Apex permission checks with FeatureManagement.checkPermission() and converted Workflow Rules to before-save Flows.",
        "Refactored 15+ test classes to least-privilege, persona-based security testing.",
        "Implemented fflib Selector, Domain, and Service patterns with CRUD and FLS enforcement on SOQL query paths.",
        "Raised Apex test scores by 25 to 40 points, removed MIXED_DML_OPERATION failures with @testSetup, and stabilized tests for least-privilege users.",
        "Isolated callout-dependent Apex in tests with HttpCalloutMock and the Stub API. Covered success, failure, and bulk paths.",
      ],
    },
    {
      date: "2018 to 2022",
      title: "Lead Frontend Engineer",
      company: "CodeScience",
      companyHref: "https://www.codescience.com",
      bullets: [
        "Delivered enterprise Salesforce solutions for Fortune 500 clients, including RingCentral and Ford, for 50,000+ daily users.",
        "Led UI and Apex architecture for 15+ projects with TypeScript, LWC, service classes, and trigger patterns, and set the core design systems.",
        "Was a core contributor to Salesforce DevOps Center and improved deployment efficiency for 1000+ organizations.",
        "Designed Apex integration and orchestration layers for AppExchange-grade managed package features, and applied Redux state management that cut component complexity by 40%.",
        "Mentored a team of 8 developers in JavaScript practices and Salesforce development.",
        "Mocked HTTP callouts with HttpCalloutMock and the Stub API to test AppExchange-grade managed package integration code without live endpoints.",
      ],
    },
    {
      date: "2018",
      title: "Senior JavaScript Developer",
      company: "CNN",
      companyHref: "https://www.cnn.com",
      bullets: [
        "Developed cross-platform applications for 2M+ daily users on iOS, Roku, and Samsung devices.",
        "Built a real-time news delivery system with React and Node that handles 100K+ concurrent users.",
        "Cut application load time by 45% with performance optimization.",
        "Led UI development for the CNN streaming platform launch.",
      ],
    },
    {
      date: "2014 to 2018",
      title: "Senior Software Engineer",
      company: "Cox Automotive",
      companyHref: "https://www.coxautoinc.com",
      bullets: [
        "Architected Node microservices that process 500K+ daily automotive transactions.",
        "Led a team of 6 frontend engineers and developed a component library used by 20+ applications.",
        "Built a React auction check-in system and deployed it to 100+ locations nationwide.",
        "Developed full-stack applications with Java Spring Boot for 50K+ automotive dealers.",
      ],
    },
    {
      date: "2013",
      title: "Lead Frontend Developer",
      company: "Look-Listen",
      companyHref: "https://www.linkedin.com/company/look-listen/",
      bullets: [
        "Led frontend development for 10+ major brands, including Alternative Apparel and Matchstic.",
        "Implemented a responsive design system and cut the mobile bounce rate by 35%.",
        "Established a development workflow with Node and Sass and raised team velocity by 50%.",
        "Built a social media integration platform that handles 100K+ daily API calls.",
        "Managed AWS infrastructure for 1M+ monthly active users.",
      ],
    },
    {
      date: "2010 to 2013",
      title: "Senior Software Developer",
      company: "Paper Tiger",
      companyHref: "https://www.linkedin.com/company/the-monticello-corporation/",
      bullets: [
        "Developed a SaaS platform for 20K+ users with PHP and JavaScript.",
        "Implemented a Google Docs API integration that processes 50K+ documents a month.",
        "Built a single-page application and raised customer support efficiency by 40%.",
        "Designed a Ruby on Rails asset pipeline and cut page load times by 60%.",
      ],
    },
  ],
  education: [
    {
      date: "2005 to 2010",
      title: "B.Sc. Computer Science",
      company: "Albany State University",
      companyHref: "https://www.asurams.edu",
      bullets: [
        "Graduated with a 3.8 GPA, focused on algorithms and information security.",
        "Led development of a security research platform used by 500+ students.",
        "Conducted DNA sequencing research with Perl and BioPerl.",
        "Published a paper on information assurance in an undergraduate research journal.",
      ],
    },
  ],
  certifications: [
    { label: "Salesforce", value: "Platform Developer I" },
  ],
  footer: [
    {
      label: "linkedin.com/in/andrew-solomon-44550a24",
      href: "https://www.linkedin.com/in/andrew-solomon-44550a24",
    },
    {
      label: "github.com/andysolomon",
      href: "https://github.com/andysolomon",
    },
  ],
};

export default caseManagementResumeData;
