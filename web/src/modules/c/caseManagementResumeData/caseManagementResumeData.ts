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
      date: "Oct 2026 — Nov 2026",
      title: "Senior Salesforce Developer",
      company: "Cross Country Consulting (via Vectr Solutions), Yoga Alliance",
      companyHref: "",
      bullets: [
        "Built Lightning Web Components and Apex for YAPortal, Yoga Alliance's Experience Cloud member portal, across credential applications, checkout, and billing: 16 merged PRs, 8 new LWCs, and 4 new Apex controllers.",
        "Built the membership add-on and benefits on the payment page: on by default, showing the member discount, and adding or removing the membership line item; later linked credential benefits to the application.",
        "Added membership auto-renewal at checkout with a consent checkbox that records the member's legal acceptance, with controller access limited to the order's primary contact and 100% controller coverage.",
        "Built the Logos & Trademarks experience: credential mark and logo downloads, plus certificate and ID-card PDFs generated client-side with jsPDF.",
        "Delivered invoice history on the Billing page, listing paid orders, with PDF invoice download from each row.",
        "Fixed P1 and P2 defects across the application wizard, payment, and before-apply flows, and standardized one shared loading spinner across the application.",
        "Wrote 7 Apex test classes with about 94 test methods.",
      ],
    },
    {
      date: "2023 — 2024",
      title: "Senior Salesforce Developer",
      company: "MagMutual",
      companyHref: "https://www.magmutual.com",
      bullets: [
        "Led development of Lightning Web Components platform serving 10,000+ healthcare professionals, improving user engagement by 30%",
        "Architected enterprise Git workflow system with GitHub Actions, reducing deployment time by 40% across 5 development teams",
        "Developed Apex-backed real-time analytics dashboard processing 1M+ daily transactions with 99.9% uptime",
        "Implemented Apex and Jest testing suites achieving 95% code coverage and WCAG 2.1 compliance",
        "Built GraphQL-powered headless CMS integration, reducing content update time by 60%",
        "Designed component library based on IBM Carbon Design System, deployed across 3 customer-facing applications",
        "Built integrations between Salesforce and external systems through integration middleware.",
      ],
    },
    {
      date: "Apr 2022 — Jan 2023",
      title: "Senior Salesforce Developer",
      company: "Department of Veterans Affairs — PSIP",
      companyHref: "",
      bullets: [
        "Designed and delivered a Salesforce case management system for VA Personnel Security & Investigations Program (PSIP)",
        "Built an Experience Cloud portal for 10,000+ applicants to submit forms and track case status",
        "Architected queue-based sharing and case assignment for 500+ investigators",
        "Implemented Apex-based SSO/JIT provisioning and Queueable permission set orchestration with resilient retry and error handling patterns",
        "Hardened Apex document access and test coverage with Security.stripInaccessible(), CRUD/FLS checks, sharing enforcement, and persona-based testing patterns",
      ],
    },
    {
      date: "May 2021 — Mar 2022",
      title: "Salesforce Developer",
      company: "Department of Veterans Affairs — VBA QMS",
      companyHref: "",
      bullets: [
        "Set criteria for choosing Flow or Apex, and resolved conflicts between automations by applying the Salesforce order of execution.",
        "Replaced custom Apex permission checks with FeatureManagement.checkPermission() and modernized Workflow Rules to before-save Flows",
        "Refactored 15+ test classes to least-privilege, persona-based security testing",
        "Implemented fflib Selector, Domain, and Service patterns with CRUD/FLS enforcement across SOQL query paths",
        "Improved Apex test scores by 25-40 points, eliminated MIXED_DML_OPERATION failures via @testSetup, and stabilized tests around least-privilege users",
        "Isolated callout-dependent Apex in tests with HttpCalloutMock and the Stub API, covering success, failure, and bulk paths.",
      ],
    },
    {
      date: "2018 — 2022",
      title: "Lead Frontend Engineer",
      company: "CodeScience",
      companyHref: "https://www.codescience.com",
      bullets: [
        "Delivered enterprise Salesforce solutions for Fortune 500 clients including RingCentral and Ford, serving 50,000+ daily users",
        "Led UI and Apex architecture for 15+ projects using TypeScript, LWC, service classes, and trigger patterns, establishing core design systems",
        "Core contributor to Salesforce DevOps Center, improving deployment efficiency for 1000+ organizations",
        "Designed Apex integration and orchestration layers for AppExchange-grade managed package features while implementing Redux state management patterns that reduced component complexity by 40%",
        "Mentored team of 8 developers in modern JavaScript practices and Salesforce development",
        "Mocked HTTP callouts with HttpCalloutMock and the Stub API to test AppExchange-grade managed-package integration code without live endpoints.",
      ],
    },
    {
      date: "2018",
      title: "Senior JavaScript Developer",
      company: "CNN",
      companyHref: "https://www.cnn.com",
      bullets: [
        "Developed cross-platform applications reaching 2M+ daily users across iOS, Roku, and Samsung devices",
        "Built real-time news delivery system using React and Node, handling 100K+ concurrent users",
        "Reduced application load time by 45% through performance optimization",
        "Led UI development for CNN's streaming platform launch",
      ],
    },
    {
      date: "2014 — 2018",
      title: "Senior Software Engineer",
      company: "Cox Automotive",
      companyHref: "https://www.coxautoinc.com",
      bullets: [
        "Architected Node microservices processing 500K+ daily automotive transactions",
        "Led team of 6 frontend engineers, developing component library used across 20+ applications",
        "Built React-based auction check-in system deployed to 100+ locations nationwide",
        "Developed full-stack applications using Java Spring Boot, serving 50K+ automotive dealers",
      ],
    },
    {
      date: "2013",
      title: "Lead Frontend Developer",
      company: "Look-Listen",
      companyHref: "https://www.linkedin.com/company/look-listen/",
      bullets: [
        "Led frontend development for 10+ major brands including Alternative Apparel and Matchstic",
        "Implemented responsive design system reducing mobile bounce rate by 35%",
        "Established modern development workflow with Node and Sass, improving team velocity by 50%",
        "Built social media integration platform handling 100K+ daily API calls",
        "Managed AWS infrastructure supporting 1M+ monthly active users",
      ],
    },
    {
      date: "2010 — 2013",
      title: "Senior Software Developer",
      company: "Paper Tiger",
      companyHref: "https://www.linkedin.com/company/the-monticello-corporation/",
      bullets: [
        "Developed SaaS platform serving 20K+ users with PHP and JavaScript",
        "Implemented Google Docs API integration processing 50K+ documents monthly",
        "Built single-page application improving customer support efficiency by 40%",
        "Designed Ruby on Rails asset pipeline reducing page load times by 60%",
      ],
    },
  ],
  education: [
    {
      date: "2005 — 2010",
      title: "B.Sc. Computer Science",
      company: "Albany State University",
      companyHref: "https://www.asurams.edu",
      bullets: [
        "Graduated with 3.8 GPA, focus on algorithms and information security",
        "Led development of security research platform used by 500+ students",
        "Conducted DNA sequencing research using Perl and BioPerl",
        "Published paper on information assurance in undergraduate research journal",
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
