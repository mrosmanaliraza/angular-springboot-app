import { Component, computed, input } from '@angular/core';
import { TreeNode } from 'primeng/api';
import {SearchCase} from '../../core/models/search-case.model';
import {PersonColumn}from '../../core/models/search-case.model';
import { TreeTableModule } from 'primeng/treetable';
import { PER_MAIN_COL } from '../../core/config/personColumn';

@Component({
  imports: [TreeTableModule],
  selector: 'app-person-result-table',
  templateUrl: './person-result-table.component.html',
  styleUrl: './person-result-table.css'
})
export class PersonResultTableComponent {

  nodes = input.required<TreeNode[]>();
  // personCols = input.required<PersonColumn[]>();

 readonly personCols = PER_MAIN_COL;


}
