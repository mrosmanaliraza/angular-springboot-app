import { Component } from '@angular/core';
import {SearchCaseTabs} from '../../core/models/search-case.model';
import { TabsModule } from 'primeng/tabs';
import {CaseSearchComponent} from '../../searchpage/case-search/case-search.component';
import {PersonSearchComponent} from '../../searchpage/person-search/person-search.component';

@Component({
  imports: [TabsModule, CaseSearchComponent, PersonSearchComponent],
  selector: 'app-search-criteria',
  styleUrl: './search-criteria.component.css',
  templateUrl: './search-criteria.component.html',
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
