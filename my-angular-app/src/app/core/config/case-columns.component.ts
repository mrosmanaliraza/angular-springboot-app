import { SubTableColumn } from '../models/case.model';
import { SearchColumn } from '../models/search-case.model';

export const CASE_MAIN_COLUMNS: SearchColumn[] = [
  { field: 'alert', header: '', width: '2%' },
  { field: 'select', header: '', width: '2%' },
  { field: 'lock', header: '', width: '2%' },
  { field: 'icon', header: '', width: '3%' },
  { field: 'caseName', header: 'Case Name', width: '15%' },
  { field: 'caseId', header: 'Case ID', width: '7%' },
  { field: 'actions', header: 'Actions', width: '7%' },
  { field: 'caseType', header: 'Case Type', width: '10%' },
  { field: 'caseDetail', header: 'Case Detail', width: '11%' },
  { field: 'openDate', header: 'Open Date', width: '9%' },
  { field: 'assignType', header: 'Assign Type', width: '9%' },
  { field: 'address', header: 'Address', width: '11%' },
  { field: 'primaryWorker', header: 'Primary Worker', width: '10%' },
];

// Level 2: rows directly under a group (Activity Notes, Education, ...)
export const CASE_SUB_COLUMNS: Record<string, SubTableColumn[]> = {
  'Activity Notes': [
    { field: 'activityName', header: 'Activity Name', width: '22%' },
    { field: 'participant', header: 'Participant', width: '18%' },
    { field: 'activityDate', header: 'Activity Date', width: '16%' },
    { field: 'contactMethod', header: 'Contact Method', width: '16%' },
    { field: 'durationMinutes', header: 'Duration (Min)', width: '14%' },
    { field: 'status', header: 'Status', width: '14%' },
  ],
  Assignment: [
    { field: 'assignee', header: 'Assignee', width: '25%' },
    { field: 'role', header: 'Role', width: '20%' },
    { field: 'startDate', header: 'Start Date', width: '20%' },
    { field: 'endDate', header: 'End Date', width: '20%' },
    { field: 'status', header: 'Status', width: '15%' },
  ],
  Education: [
    { field: 'courseName', header: 'Course Name', width: '25%' },
    { field: 'caseManager', header: 'Case Manager', width: '20%' },
    { field: 'priority', header: 'Priority', width: '12%' },
    { field: 'lastInteraction', header: 'Last Interaction', width: '18%' },
    { field: 'status', header: 'Status', width: '15%' },
    { field: 'progressPercentage', header: 'Progress %', width: '10%' },
  ],
  Eligibility: [
    { field: 'eligibilityType', header: 'Program', width: '35%' },
    { field: 'effectiveDate', header: 'Eligibility Date', width: '35%' },
    { field: 'status', header: 'Status', width: '30%' },
  ],
  'Income/Resources': [
    { field: 'source', header: 'Income Source', width: '30%' },
    { field: 'amount', header: 'Amount', width: '25%' },
    { field: 'frequency', header: 'Frequency', width: '20%' },
    { field: 'effectiveDate', header: 'Effective Date', width: '25%' },
  ],
  'Medical/Mental Health': [
    { field: 'provider', header: 'Provider', width: '30%' },
    { field: 'type', header: 'Type', width: '25%' },
    { field: 'entryDate', header: 'Service Date', width: '25%' },
    { field: 'status', header: 'Status', width: '20%' },
  ],
  Meetings: [
    { field: 'participant', header: 'Participant', width: '40%' },
    { field: 'role', header: 'Role', width: '35%' },
    { field: 'status', header: 'Status', width: '25%' },
  ],
  'Placement/Services': [
    { field: 'Placement', header: 'Placement', width: '11%' },
    { field: 'Participant', header: 'Participant', width: '11%' },
    { field: 'Begin Date', header: 'Begin Date', width: '10%' },
    { field: 'End Date', header: 'End Date', width: '10%' },
    { field: 'End Reason', header: 'End Reason', width: '11%' },
    { field: 'THV With', header: 'THV With', width: '11%' },
    { field: 'Provider', header: 'Provider', width: '18%' },
    { field: 'Service', header: 'Service', width: '18%' },
  ],
};

// Level 3: rows nested under a level-2 row
export const CASE_NESTED_COLUMNS: Record<string, SubTableColumn[]> = {
  Education: [
    { field: 'languageName', header: 'Language', width: '25%' },
    { field: 'instructor', header: 'Instructor', width: '20%' },
    { field: 'startDate', header: 'Start Date', width: '15%' },
    { field: 'endDate', header: 'End Date', width: '15%' },
    { field: 'grade', header: 'Grade', width: '10%' },
    { field: 'status', header: 'Status', width: '15%' },
  ],
  'Placement/Services': [
    { field: 'Rate Setting', header: 'Rate Setting', width: '17%' },
    { field: 'Type', header: 'Type', width: '16%' },
    { field: 'Begin Date', header: 'Begin Date', width: '16%' },
    { field: 'End Date', header: 'End Date', width: '16%' },
    { field: 'Status', header: 'Status', width: '17%' },
    { field: 'End Reason', header: 'End Reason', width: '18%' },
  ],
};