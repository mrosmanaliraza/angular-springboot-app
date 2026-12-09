import {  Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { TreeNode } from 'primeng/api';

@Injectable ({
    providedIn: 'root'
})
export class PersonServiceService {

    private personService = httpResource<TreeNode[]> (
        () => 'assets/data/person.json',
        {defaultValue: []}
    )

    // readonly isLoading = this.personService.isLoading;
    // readonly error = this.personService.error;

    readonly personTree = this.personService.value.asReadonly();
}
