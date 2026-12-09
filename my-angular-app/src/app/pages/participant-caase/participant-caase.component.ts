import {afterNextRender, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TreeTableModule} from 'primeng/treetable';
import {TreeNode} from 'primeng/api';
import {CommonModule} from '@angular/common';

type IconConfigure = {
  isImage: boolean;
  value: string;
};

@Component({
  imports: [CommonModule, TreeTableModule],
  selector: 'app-participant-caase',
  styleUrl: './participant-caase.component.css',
  templateUrl: './participant-caase.component.html',
})
export class ParticipantCaaseComponent implements OnInit {

  caseNode: TreeNode[] = [];

  constructor(private http: HttpClient, public cd: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.http.get<TreeNode[]>('/assets/participantCase.json').subscribe ({
      next: (data) => {
      console.log("loaded JSON data", data);
      this.caseNode = [...data];
      this.cd.detectChanges();
      },
      error: (err) => {
       console.error('Failed to load participantCase.json:', err); 
      }
        });
   }


  private collapseAllNodes(node: TreeNode): TreeNode {
    node.expanded = false; // Forces this row level to lock collapsed closed
    if (node.children && node.children.length > 0) {
      node.children.forEach(child => this.collapseAllNodes(child));
    }
    return node;
  }

  caseColumns = [

    {field: 'alert', header: '', width: '2%'},
    {field: 'select', header: '', width: '2%'},
    {field: 'lock', header: '', width: '2%'},
    {field: 'icon', header: '', width: '5%'},
    {field: 'caseName', header: 'Case Name', width: '15%'},
    {field: 'caseId', header: 'Case ID', width: '7%'},
    {field: 'actions', header: 'Actions', width: '7%'},
    {field: 'caseType', header: 'Case Type', width: '10%'},
    {field: 'caseDetail', header: 'Case Detail', width: '11%'},
    {field: 'openDate', header: 'Open Date', width: '9%'},
    {field: 'assignType', header: 'Assign Type', width: '9%'},
    {field: 'address', header: 'Address', width: '11%'},
    {field: 'primaryWorker', header: 'Primary Worker', width: '10%'},
  ];

  placementCaseColumns = [
    {field: 'Placement', header: 'Placement', width: '11%'},
    {field: 'Participant', header: 'Participant', width: '11%'},
    {field: 'Begin Date', header: 'Begin Date', width: '10%'},
    {field: 'End Date', header: 'End Date', width: '10%'},
    {field: 'End Reason', header: 'End Reason', width: '11%'},
    {field: 'THV With', header: 'THV With', width: '11%'},
    {field: 'Provider', header: 'Provider', width: '18%'},
    {field: 'Service', header: 'Service', width: '18%'},
  ];
  rateSettingColumns = [
    {field: 'Rate Setting', header: 'Rate Setting', width: '17%'},
    {field: 'Type', header: 'Type', width: '16%'},
    {field: 'Begin Date', header: 'Begin Date', width: '16%'},
    {field: 'End Date', header: 'End Date', width: '16%'},
    {field: 'Status', header: 'Status', width: '17%'},
    {field: 'End Reason', header: 'End Reason', width: '18%'},
  ];
  activityCaseColumns = [
    {field: 'Activity Name', header: 'Activity Name', width: '150px'},
    {field: 'Participant', header: 'Participant', width: '150px'},
  ];
  educationCaseColumns = [
    {field: 'courseName', header: 'Course Name', width: '250px'},
    {field: 'caseManager', header: 'Case Manager', width: '150px'},
    {field: 'status', header: 'Status', width: '150px'},
    {field: 'priority', header: 'Priority', width: '150px'},
    {field: 'lastInteraction', header: 'Last Interaction', width: '150px'},
    {field: 'progressPercentage', header: 'Progress', width: '150px'}
  ];

  assignmentCaseColumns = [
    {field: 'assignee', header: 'Assignee', width: '150px'},
    {field: 'role', header: 'Role', width: '150px'},
    {field: 'startDate', header: 'Start Date', width: '150px'},
    {field: 'endDate', header: 'End Date', width: '150px'},
    {field: 'status', header: 'Status', width: '150px'}
  ];
  eligibilityCaseColumns = [
    {field: 'eligibilityType', header: 'Eligibility Type', width: '150px'},
    {field: 'status', header: 'Status', width: '150px'},
    {field: 'effectiveDate', header: 'Effective Date', width: '150px'},
  ];
  medicalCaseColumns = [
    {field: 'provider', header: 'Provider/Facility', width: '220px'},
    {field: 'type', header: 'Medical Type', width: '140px'},
    {field: 'entryDate', header: 'Entry Date', width: '140px'},
    {field: 'status', header: 'Status', width: '140px'},
  ];

  incomeCaseColumns = [
    {field: 'source', header: 'Income Source', width: '220px'},
    {field: 'amount', header: 'Amount', width: '140px'},
    {field: 'frequency', header: 'Frequency', width: '140px'},
    {field: 'effectiveDate', header: 'Effective Date', width: '160px'},
  ];

  meetingCaseColumns = [
    {field: 'participant', header: 'Participant', with: '220px'},
    {field: 'role', header: 'Role', with: '150px'},
    {field: 'status', header: 'Status', with: '150px'},
  ];

  getDynamicIcon(rowNode: any): IconConfigure {

    const parentData = rowNode?.parent?.node?.data || rowNode?.parent?.data;
    const data = rowNode?.node?.data || rowNode?.data;
    const isExpanded = !!rowNode?.expanded;
    const currentLevel = rowNode?.level ?? 1;

    const cleanIconPath = (path: string): string => {
      let clean = path.replace('asserts/', 'assets/');
      if (!clean.includes('/')) {
        clean = `assets/icons/${clean}`;
      }
      return clean;
    };


    if (currentLevel === 1) {
      const baseIcon = data?.icon;
      if (baseIcon && typeof baseIcon === 'string' && baseIcon.endsWith('png')) {
        const cleanPath = baseIcon.includes('/') ? baseIcon : `assets/icons/${baseIcon}`;
        return {
          isImage: true, value: cleanPath
        }

      }
      return {
        isImage: false, value: baseIcon || 'pi pi folder'
      }
    }

    if (currentLevel === 3) {
      const childIcon = data?.icon;
      if (childIcon && typeof childIcon === 'string' && childIcon.endsWith('png')) {
        const cleanpath = childIcon.includes('/') ? childIcon : `assets/icons/${childIcon}`;
        return {isImage: true, value: cleanpath}
      }
      return {isImage: false, value: childIcon || 'pi pi folder'}

    }


    const parentIcon = parentData?.customIcon || parentData?.icon;
    if (parentIcon && typeof parentIcon === 'string' && parentIcon.endsWith('png')) {
      const cleanPath = parentIcon.includes('/') ? parentIcon : `assets/icons/${parentIcon}`;
      return {isImage: true, value: cleanPath}
    }


    if (isExpanded && data?.expandedicon && typeof data.expandedicon === 'string' && data.expandedicon.endsWith('.png')) {
      const cleanPath = data.expandedicon.includes('/') ? data.expandedicon : `assets/icons/${data.expandedicon}`;
      return {isImage: true, value: cleanPath};
    }

    if (!isExpanded && data?.collapsedicon && typeof data.collapsedicon === 'string' && data.collapsedicon.endsWith('png')) {
      const cleanPath = data.collapsedicon.includes('/') ? data.collapsedicon : `assets/icons/${data.collapsedicon}`;
      return {isImage: true, value: cleanPath}
    }


    return {isImage: false, value: isExpanded ? 'pi pi-folder-open case-icon' : 'pi pi-folder case-icon'}
  }
}
