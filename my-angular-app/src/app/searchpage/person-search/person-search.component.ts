import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { SearchColumn, CaseSearchFilters, INITIAL_FILTERS,} from '../../core/models/search-case.model';
import { ParticipantService } from '../../core/service/participant.service';
import { LabelModule } from 'primeng/label';
import { INITIAL_PERSON_FILTERS, PersonColumn, PersonSearchFilters, PersonSearchResult } from '../../core/models/search-case.model';
import { SearchStateService } from '../../core/service/search-state.service';
import { PersonResultTableComponent } from '../../searchpage/person-search/person-result-table.component';
import { TreeNode } from 'primeng/api';
import { readonly } from '@angular/forms/signals';
import {PersonServiceService} from '../../core/service/person-service.service';







@Component({
  imports: [FormsModule, ButtonModule, CheckboxModule, InputTextModule, SelectModule, TableModule, TooltipModule, LabelModule,
    PersonResultTableComponent],
  selector: 'app-person-search',
  templateUrl: './person-search.component.html',
  standalone: true
})

export class PersonSearchComponent {
  private participantService = inject(ParticipantService);
  private state = inject(SearchStateService);
  private personService = inject(PersonServiceService);

  activeTab = this.state.activeTab;
  checked = false;
  value: string | undefined;
  dateRestrictedChecked = false;
  participantViewChecked = false;
  selectedMajorCourse: string | undefined;
  showPersonExtras = signal<boolean>(false);
  loading = signal(false);

  personModel = this.state.personModel;
  personSearch = this.state.personSearch;
  personResults = this.state.personResult;



  filters = signal<PersonSearchFilters>({ ...INITIAL_PERSON_FILTERS });
  appliedFilters = signal<PersonSearchFilters | null>(null);

  readonly genderOptions = [
    { label: 'Female', value: 'F' },
    { label: 'Male', value: 'M' },
    { label: 'Other / Non-Binary', value: 'X' },
  ];

  readonly additionalOptions = [
    { label: 'Active Cases Only', value: 'ACTIVE' },
    { label: 'Include Alias Names', value: 'ALIAS' },
    { label: 'Include Closed Cases', value: 'CLOSED' },
  ];

  readonly sortOptions = [
    { label: 'Alpha', value: 'alpha' },
    { label: 'Person ID', value: 'personId' },
    { label: 'DOB', value: 'dob' },
  ];

  readonly personCols = signal<PersonColumn[]>([
    { field: 'alert', header: '', width: '3%' },
    { field: 'icon', header: '', width: '4%' },
    { field: 'personName', header: 'Person Name', width: '18%' },
    { field: 'personId', header: 'Person ID', width: '10%' },
    { field: 'actions', header: 'Actions', width: '8%' },
    { field: 'dob', header: 'DOB', width: '10%' },
    { field: 'age', header: 'Age', width: '6%' },
    { field: 'gender', header: 'Gender', width: '8%' },
    { field: 'ssn', header: 'SSN', width: '11%' },
    { field: 'address', header: 'Address', width: '14%' },
    { field: 'phone', header: 'Phone', width: '8%' },
  ]).asReadonly();

  updateField<K extends keyof PersonSearchFilters>(key: K, value: PersonSearchFilters[K]) {
    this.filters.update((prev) => ({ ...prev, [key]: value }));
  }

  onSearch() {
    this.appliedFilters.set({ ...this.filters() });
  }

  onReset() {
    this.filters.set({ ...INITIAL_PERSON_FILTERS })
    this.appliedFilters.set(null);
  }

  readonly personsReturned = computed<TreeNode[]>(() => {
    const criteria = this.appliedFilters();
    if (!criteria) return [];

    return this.personService.personTree().filter((node) => {
      const d: any = node.data ?? {};
      const matchName =
        !criteria.lastName ||
        (d.personName ?? '').toLowerCase().includes(criteria.lastName.toLowerCase().trim());
      const matchId =
        !criteria.personId ||
        String(d.personId ?? '').toLowerCase().includes(criteria.personId.toLowerCase().trim());

        const matchFirstName = !criteria.firstName || (d.lastName ?? ' ').includes(criteria.lastName.toLowerCase().trim());
      return matchName && matchId && matchFirstName;
    });
  });


  




}
