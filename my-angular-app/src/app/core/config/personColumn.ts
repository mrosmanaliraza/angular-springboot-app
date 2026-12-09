import { signal } from "@angular/core";
import { PersonColumn } from '../models/search-case.model';

export const PER_MAIN_COL = signal<PersonColumn[]>  ([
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
