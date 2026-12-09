import { Component, signal } from '@angular/core';
import {SearchColumn} from '../../core/models/search-case.model';
import { TabsModule } from 'primeng/tabs';
import {SearchCaseTabs} from '../../core/models/search-case.model';

@Component({
  imports: [TabsModule],
  selector: 'app-search-criteria',
  styleUrl: './search-criteria.component.css',
  templateUrl: './search-criteria.component.html',
  standalone: true
})
export class SearchCriteriaComponent {
  
   



   tabs = [
    { id: 'case', label: 'Case' },
    { id: 'person', label: 'Person' },
    { id: 'provider', label: 'Provider/Organization' },
    { id: 'worker', label: 'Worker' },
    { id: 'education', label: 'Education' },
  ];



}
