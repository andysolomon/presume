// LWC namespace modules. LWR resolves `c/*` at runtime; TS needs an ambient
// declaration so typed imports from other modules work.

declare module 'c/resumeData' {
  const resume: import('../modules/c/resumeData/resumeData').Resume;
  export default resume;
  export type {
    Resume,
    MetaItem,
    SkillItem,
    CvEvent,
    FooterLink,
  } from '../modules/c/resumeData/resumeData';
}

declare module 'c/steampunkResumeData' {
  const steampunkResumeData: import('../modules/c/steampunkResumeData/steampunkResumeData').SteampunkResumeData;
  export default steampunkResumeData;
  export type {
    SteampunkResumeData,
    SteampunkSkill,
    SteampunkEvent,
    SteampunkFooterLink,
  } from '../modules/c/steampunkResumeData/steampunkResumeData';
}

declare module 'c/caseManagementResumeData' {
  const caseManagementResumeData: import('../modules/c/caseManagementResumeData/caseManagementResumeData').CaseManagementResumeData;
  export default caseManagementResumeData;
  export type {
    CaseManagementResumeData,
    CaseManagementSkill,
    CaseManagementEvent,
    CaseManagementFooterLink,
  } from '../modules/c/caseManagementResumeData/caseManagementResumeData';
}
