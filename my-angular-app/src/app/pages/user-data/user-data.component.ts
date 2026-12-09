import { Component, inject, signal } from '@angular/core';
import {ParticipantService} from '../../core/service/participant.service';
import { first, last } from 'rxjs';
import { LabelModule } from 'primeng/label';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SubTableColumn, TableColumn } from '../../core/models/case.model';
import { TreeTable } from 'primeng/treetable';
import { TreeTableModule } from 'primeng/treetable';
import { icon } from '@primeuix/themes/aura-compat/avatar';
import { NgClass } from '@angular/common';

export interface SubCol {
  field: string;
  header: string;
  width: string;
}


@Component({
   imports: [LabelModule, InputTextModule, ButtonModule, TreeTable, TreeTableModule, NgClass],
  selector: 'app-user-data',
  styleUrl: './user-data.component.css',
  templateUrl: './user-data.component.html',
  standalone: true
})
export class UserDataComponent {
  participantService = inject(ParticipantService);

 readonly mainCols = signal<TableColumn[]>([
    { field: 'alert', header: '', width: '2%' },
    { field: 'select', header: '', width: '2%' },
    { field: 'lock', header: '', width: '2%' },
    { field: 'icon', header: '', width: '5%' },
    { field: 'caseName', header: 'Case Name', width: '15%' },
    { field: 'caseId', header: 'Case ID', width: '7%' },
    { field: 'actions', header: 'Actions', width: '7%' },
    { field: 'caseType', header: 'Case Type', width: '10%' },
    { field: 'caseDetail', header: 'Case Detail', width: '11%' },
    { field: 'openDate', header: 'Open Date', width: '9%' },
    { field: 'assignType', header: 'Assign Type', width: '9%' },
    { field: 'address', header: 'Address', width: '11%' },
    { field: 'primaryWorker', header: 'Primary Worker', width: '10%' },

 ]).asReadonly();

 readonly subCategoryColumns = signal<Record<string, SubTableColumn[]>>({

     'Activity Notes': [
      { field: 'activityName', header: 'Activity Name', width: '180px' },
      { field: 'participant', header: 'Participant', width: '160px' },
      { field: 'activityDate', header: 'Activity Date', width: '160px' },
      { field: 'contactMethod', header: 'Contact Method', width: '160px' },
      { field: 'durationMinutes', header: 'Duration Minutes', width: '160px' },
      { field: 'status', header: 'Status', width: '160px' }

    ],
      
    'Assignment': [
      { field: 'assignee', header: 'Assignee', width: '150px' },
      { field: 'role', header: 'Role', width: '160px' },
      { field: 'startDate', header: 'Start Date', width: '120px' },
      { field: 'endDate', header: 'End Date', width: '120px' },
      { field: 'status', header: 'Status', width: '100px' },
    ],
    'Education': [
      { field: 'courseName', header: 'Course Name', width: '240px' },
      { field: 'caseManager', header: 'Case Manager', width: '150px' },
      { field: 'status', header: 'Status', width: '150px' },
      { field: 'priority', header: 'Priority', width: '100px' },
      { field: 'lastInteraction', header: 'Last Interaction', width: '130px' },
      { field: 'progressPercentage', header: 'Progress %', width: '100px' },
    ],
    'Eligibility': [
      { field: 'eligibilityType', header: 'Eligibility Type', width: '160px' },
      { field: 'status', header: 'Status', width: '130px' },
      { field: 'effectiveDate', header: 'Effective Date', width: '140px' },
    ],
    'Income/Resources': [
      { field: 'source', header: 'Source', width: '140px' },
      { field: 'amount', header: 'Amount', width: '120px' },
      { field: 'frequency', header: 'Frequency', width: '130px' },
      { field: 'effectiveDate', header: 'Effective Date', width: '140px' },
    ],
    'Medical/Mental Health': [
      { field: 'provider', header: 'Provider', width: '180px' },
      { field: 'type', header: 'Type', width: '150px' },
      { field: 'entryDate', header: 'Entry Date', width: '130px' },
      { field: 'status', header: 'Status', width: '120px' },
    ],
    'Meetings': [
      { field: 'participant', header: 'Participant', width: '160px' },
      { field: 'role', header: 'Role', width: '160px' },
      { field: 'status', header: 'Status', width: '130px' },
    ],
    'Placement/Services': [
      { field: 'Placement', header: 'Placement', width: '110px' },
      { field: 'Participant', header: 'Participant', width: '110px' },
      { field: 'Begin Date', header: 'Begin Date', width: '110px' },
      { field: 'End Date', header: 'End Date', width: '110px' },
      { field: 'End Reason', header: 'End Reason', width: '180px' },
      { field: 'Provider', header: 'Provider', width: '120px' },
      { field: 'Service', header: 'Service', width: '190px' },
    ],
  }).asReadonly();

  // 3rd Sub header And Data
  readonly rateSettingColumns = signal<SubTableColumn[]>([
    { field: 'Rate Setting', header: 'Rate Setting', width: '160px' },
    { field: 'Type', header: 'Type', width: '160px' },
    { field: 'Begin Date', header: 'Begin Date', width: '120px' },
    { field: 'End Date', header: 'End Date', width: '120px' },
    { field: 'Status', header: 'Status', width: '110px' },
    { field: 'End Reason', header: 'End Reason', width: '140px' },
  ]).asReadonly();

  readonly educationSubColumns = signal<SubTableColumn[]> ([  
    { field: 'languageName', header: 'Language Name', width: '160px' },
    { field: 'instructor', header: 'Instructor', width: '160px' },
    { field: 'startDate', header: 'Start Date', width: '120px' },
    { field: 'End Date', header: 'End Date', width: '120px' },
    { field: 'grade', header: 'Grade', width: '110px' },
    { field: 'status', header: 'Status', width: '140px' },
   ]).asReadonly();

  

  
}
