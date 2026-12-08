import { LightningElement, track } from 'lwc';
import caseManagementResumeData from 'c/caseManagementResumeData';

type Theme = 'dark' | 'light';
const STORAGE_KEY = 'resume-theme';

/* Case-management framing lives in this module. Prior roles come from
   caseManagementResumeData (not shared resumeData) so this route's bundle
   stays limited to the employers and claims on this page. */

const CASE_MANAGEMENT_SUBTITLE =
  'Senior Salesforce Developer — case management, Experience Cloud, queue-based assignment, Flows, Apex, and test architecture';

const CASE_MANAGEMENT_SUMMARY =
  'Senior Salesforce Developer with 15+ years of software development experience and 20+ full end-to-end Salesforce implementations for Fortune 500 companies and federal agencies, including the VA. Designed and delivered a Salesforce case management system for the VA Personnel Security & Investigations Program, with an Experience Cloud portal for 10,000+ applicants and queue-based sharing and case assignment for 500+ investigators. Built Lightning Web Components and Apex for Yoga Alliance\'s Experience Cloud member portal across credential applications, checkout, and billing. At VA VBA QMS, set criteria for choosing Flow or Apex and resolved automation conflicts with the Salesforce order of execution, alongside fflib, before-save Flows, and least-privilege test architecture. Deep Apex practice across trigger frameworks, sharing models, CRUD/FLS enforcement, and persona-based testing. Salesforce Platform Developer I. Holds an active national security clearance.';

const CASE_MANAGEMENT_HIGHLIGHTS = [
  'Designed and delivered a Salesforce case management system for VA PSIP: an Experience Cloud portal for 10,000+ applicants, queue-based sharing and case assignment for 500+ investigators, Apex-based SSO/JIT provisioning, and hardened document access with Security.stripInaccessible(), CRUD/FLS checks, and persona-based testing.',
  'Built Lightning Web Components and Apex for Yoga Alliance\'s Experience Cloud member portal (YAPortal) across credential applications, checkout, and billing: 16 merged PRs, 8 new LWCs, 4 new Apex controllers, and 7 Apex test classes with about 94 test methods.',
  'At VA VBA QMS, set criteria for choosing Flow or Apex, applied the Salesforce order of execution, modernized Workflow Rules to before-save Flows, refactored 15+ test classes to least-privilege persona-based testing, and implemented fflib Selector, Domain, and Service patterns.',
  'Security-first Apex across sharing enforcement, least-privilege users, and persona-based tests. Salesforce Platform Developer I. Holds an active national security clearance.',
];

type RenderedSkill = { key: string; label: string; value: string };

type RenderedEngagement = {
  key: string;
  label: string;
  date: string;
  title: string;
  companySeparator: string;
  company: string;
  companyHref: string;
  hasCompanyLink: boolean;
  bullets: { key: string; text: string }[];
};

type RenderedEvent = {
  key: string;
  date: string;
  title: string;
  companySeparator: string;
  company: string;
  companyHref: string;
  hasCompanyLink: boolean;
  bullets: { key: string; text: string }[];
  engagements: RenderedEngagement[];
  hasEngagements: boolean;
};

type RenderedFooter = { key: string; label: string; href: string };
type RenderedHighlight = { key: string; text: string };

type SourceEvent = (typeof caseManagementResumeData.experience)[number];

export default class CaseManagementResume extends LightningElement {
  @track theme: Theme = 'dark';

  override connectedCallback(): void {
    const saved = this.readSavedTheme();
    if (saved) {
      this.theme = saved;
    }
    this.applyTheme();
  }

  get header() {
    return {
      ...caseManagementResumeData.header,
      subtitle: CASE_MANAGEMENT_SUBTITLE,
    };
  }

  get hasNameLink(): boolean {
    return Boolean(caseManagementResumeData.header.nameHref);
  }

  get nameHref(): string {
    return caseManagementResumeData.header.nameHref;
  }

  get summary(): string {
    return CASE_MANAGEMENT_SUMMARY;
  }

  get highlights(): RenderedHighlight[] {
    return CASE_MANAGEMENT_HIGHLIGHTS.map((text, index) => ({
      key: `highlight-${index}`,
      text,
    }));
  }

  get skills(): RenderedSkill[] {
    return caseManagementResumeData.skills.map((s, i) => ({
      key: `skill-${i}`,
      label: `${s.label}:`,
      value: s.value,
    }));
  }

  get experience(): RenderedEvent[] {
    return caseManagementResumeData.experience.map((e, i) => this.toRenderedEvent(e, `exp-${i}`));
  }

  get education(): RenderedEvent[] {
    return caseManagementResumeData.education.map((e, i) => this.toRenderedEvent(e, `edu-${i}`));
  }

  get certifications(): RenderedSkill[] {
    return caseManagementResumeData.certifications.map((s, i) => ({
      key: `cert-${i}`,
      label: s.label ? `${s.label}:` : '',
      value: s.value,
    }));
  }

  get hasCertifications(): boolean {
    return this.certifications.length > 0;
  }

  get footerLinks(): RenderedFooter[] {
    return caseManagementResumeData.footer.map((f, i) => ({
      key: `footer-${i}`,
      label: f.label,
      href: f.href,
    }));
  }

  get pdfHref(): string {
    return this.theme === 'light'
      ? '/assets/andrewsolomon-case-management-light.pdf'
      : '/assets/andrewsolomon-case-management.pdf';
  }

  handleThemeToggle(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, this.theme);
    } catch {
      /* localStorage unavailable; theme persists for the session only */
    }
    this.applyTheme();
  }

  private toRenderedEvent(e: SourceEvent, keyPrefix: string): RenderedEvent {
    return {
      key: keyPrefix,
      date: e.date,
      title: e.title,
      companySeparator: ' — ',
      company: e.company,
      companyHref: e.companyHref,
      hasCompanyLink: Boolean(e.companyHref),
      bullets: e.bullets.map((text, j) => ({ key: `${keyPrefix}-b${j}`, text })),
      engagements: [],
      hasEngagements: false,
    };
  }

  private readSavedTheme(): Theme | null {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.theme);
  }
}
