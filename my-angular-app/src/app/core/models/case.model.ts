export interface Case {
  alert?: string;
  select?: string;
  lock?: string;
  icon?: string;
  customicon?: string;
  expandedicon?: string;
  collapsedicon?: string;
  caseName?: string;
  caseId?: string;
  actions?: string;
  caseType?: string;
  caseDetail?: string;
  openDate?: string;
  assignType?: string;
  address?: string;
  primaryWorker?: string;
}

export interface CaseCatagory {
  // Activity Notes
  activityName?: string;
  participant?: string;
  activityDate?: string;
  contactMethod?: string;
  durationMinutes?: number;
 
  // Assignment
  assignee?: string;
  role?: string;
  startDate?: string;
  endDate?: string;
  status?: string;

  // Education
  courseName?: string;
  caseManager?: string;
  priority?: string;
  lastInteraction?: string;
  progressPercentage?: number;
  languageName?: string;
  instructor?: string;
  startData?: string;
  grade?: string


  // Eligibility & Income/Resources
  programName?: string;
  eligibilityType?: string;
  effectiveDate?: string;
  source?: string;
  amount?: string;
  frequency?: string;

  // Medical/Mental Health
  provider?: string;
  type?: string;
  entryDate?: string;

  // Placement/Services (Level 2 & Level 3 keys with spaces)
  Placement?: string;
  Participant?: string;
  'Begin Date'?: string;
  'End Date'?: string;
  'End Reason'?: string;
  'THV With'?: string;
  Provider?: string;
  Service?: string;
  'Rate Setting'?: string;
  Type?: string;
  Status?: string;
  customicon?: string;
}


// Main Table Columns
export interface TableColumn {
  field: keyof Case;
  header: string;
  width: string;
}

export interface ParticipantCase<T = Case & CaseCatagory>  {
    data:  T;
    expandedIcon?: string;
    collapsedIcon?: string;
    children?: ParticipantCase[];
}

// Sub Table Header
export interface SubTableColumn {
    field: keyof CaseCatagory;
    header: string;
    width: string;

}