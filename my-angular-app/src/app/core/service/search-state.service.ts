import { Injectable, Service, signal } from '@angular/core';
import { root } from 'postcss';
import { PersonSearchFilters } from '../models/search-case.model';
import { TreeNode } from 'primeng/api';


const blank = (): PersonSearchFilters => ({
  lastName: '',
  firstName: '',
  soundsLike: false,
  aka: false,
  personId: '',
  dob: '',
  gender:  null,
  ssn: '',
  additionalCriteria:  null,
  sortBy:  'alpha',
});

@Injectable ({
    providedIn: 'root'
})
export class SearchStateService {

    readonly activeTab = signal<string>('case');

    readonly personModel = signal<PersonSearchFilters>(blank());
    readonly personResult= signal<TreeNode[]>([]);
    readonly personSearch = signal(false);


  resetPersonSearch(){
    this.personModel.set(blank());
    this.personResult.set([]);
    this.personSearch.set(false);
  }

}
