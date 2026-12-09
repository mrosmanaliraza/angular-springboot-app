export interface SearchCase {
  alert?: string | boolean;
  icon?: string;
  lock?: boolean;
  caseName?: string;
  caseId?: string;
  caseType?: string;
  caseDetail?: string;
  openDate?: string;
  assignType?: string;
  address?: string;
  primaryWorker?: string;
  // Keep any extra fields you already had:
  firstName?: string;
  lastName?: string;
  caseNumber?: number;
}

// Separate UI-only columns (checkboxes, buttons) that aren't properties on SearchCase
export type ActionColumnField = 'select' | 'actions';

export interface SearchColumn {
  field: keyof SearchCase | ActionColumnField;
  header?: string;
  width?: string;
}

export interface SearchCaseTabs {
  label: string;
  value: string;
}

export interface CaseSearchFilters {
  lastName: string;
  firstName: string;
  soundsLike: boolean;
  caseId: string;
  zipCode: string;
  site: string | null;
  courtCaseNumber: string;
  sortBy: string;
  dateRestricted: boolean;
  participantView: boolean;
}

export const INITIAL_FILTERS: CaseSearchFilters = {
  lastName: '',
  firstName: '',
  soundsLike: false,
  caseId: '',
  zipCode: '',
  site: null,
  courtCaseNumber: '',
  sortBy: 'alpha',
  dateRestricted: false,
  participantView: false,
};

export interface PersonSearchFilters {
  lastName: string;
  firstName: string;
  soundsLike: boolean;
  aka: boolean;
  personId: string;
  dob: string;
  gender: string | null;
  ssn: string;
  additionalCriteria: string | null;
  sortBy: string | null;
}

export const INITIAL_PERSON_FILTERS: PersonSearchFilters = {
  lastName: '',
  firstName: '',
  soundsLike: false,
  aka: false,
  personId: '',
  dob: '',
  gender: null,
  ssn: '',
  additionalCriteria: null,
  sortBy: 'alpha',
};

export interface PersonSearchResult {
  alert?: string | boolean;
  icon?: string;
  personName?: string;
  personId?: string;
  dob?: string;
  age?: number | string;
  gender?: string;
  ssn?: string;
  address?: string;
  phone?: string;
}

export interface PersonColumn {
  field: keyof PersonSearchResult | ActionColumnField;
  header?: string;
  width?: string;
  data?: string;
  children?: string;
}
