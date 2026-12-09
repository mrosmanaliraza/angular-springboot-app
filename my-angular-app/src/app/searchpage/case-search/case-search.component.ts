import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { LabelModule } from 'primeng/label';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { CaseSearchFilters, INITIAL_FILTERS } from '../../core/models/search-case.model';
import { ParticipantService } from '../../core/service/participant.service';
import { CaseResultTableComponent } from './case-result-table.component';

@Component({
  imports: [
    FormsModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    SelectModule,
    TooltipModule,
    LabelModule,
    CaseResultTableComponent,
  ],
  selector: 'app-case-search',
  templateUrl: './case-search.component.html',
})
export class CaseSearchComponent {
  private participantService = inject(ParticipantService);

  // Form state signal
  filters = signal<CaseSearchFilters>({ ...INITIAL_FILTERS });

  // Applied filters (updated when user clicks "Search")
  appliedFilters = signal<CaseSearchFilters | null>(null);

  // Dropdown options
  readonly siteOptions = [
    { label: 'Main Office', value: 'MAIN' },
    { label: 'North District', value: 'NORTH' },
    { label: 'South District', value: 'SOUTH' },
  ];

  readonly sortOptions = [
    { label: 'Alpha', value: 'alpha' },
    { label: 'Case ID', value: 'caseId' },
    { label: 'Open Date', value: 'openDate' },
  ];

  updateField<K extends keyof CaseSearchFilters>(key: K, value: CaseSearchFilters[K]) {
    this.filters.update((prev) => ({ ...prev, [key]: value }));
  }

  onSearch() {
    this.appliedFilters.set({ ...this.filters() });
  }

  onReset() {
    this.filters.set({ ...INITIAL_FILTERS });
    this.appliedFilters.set(null);
  }

  // Computed search results
  readonly casesReturned = computed(() => {
    const criteria = this.appliedFilters();
    if (!criteria) return [];

    return this.participantService.caseItem().filter((node) => {
      const d = node.data ?? {};
      const matchName =
        !criteria.lastName ||
        (d.caseName ?? '').toLowerCase().includes(criteria.lastName.toLowerCase().trim());
      const matchId =
        !criteria.caseId ||
        String(d.caseId ?? '').toLowerCase().includes(criteria.caseId.toLowerCase().trim());

      return matchName && matchId;
    });
  });
}
