import { Component, computed, input, signal, effect } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { TreeTableModule } from 'primeng/treetable';
import { CASE_MAIN_COLUMNS, CASE_SUB_COLUMNS, CASE_NESTED_COLUMNS } from '../../core/config/case-columns.component';
import { SubTableColumn } from '../../core/models/case.model';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [TreeTableModule, JsonPipe],
  selector: 'app-case-result-table',
  templateUrl: './case-result-table.component.html',
  styleUrl: './case-result-table.css',
})
export class CaseResultTableComponent {
  nodes = input.required<TreeNode[]>();
  emptyMessage = input<string>('Enter criteria above and click Search.');

  readonly mainCols = CASE_MAIN_COLUMNS;

  tagged = computed(() => this.tag(this.nodes()));

  
constructor() {
  effect(() => {
    const fam = this.nodes()[0];
    const placement = fam?.children?.find(g => g.data?.caseName === 'Placement/Services');
    console.log('3rd placement children:', placement?.children?.[2]?.children?.length);
  });
}



  getSubCols(rowNode: any): SubTableColumn[] {
    const group = rowNode.node?.data?._group ?? rowNode.parent?.data?.caseName ?? '';

    const map = rowNode.level === 2 ? CASE_SUB_COLUMNS : CASE_NESTED_COLUMNS;
    const cols = map[group];

    if (!cols) {
      console.warn('No sub-columns', {
        level: rowNode.level,
        group,
        taggedGroup: rowNode.node?.data?._group,
        keys: Object.keys(map),
      });
    }
    return cols ?? [];
    console.log('sub', rowNode.level, rowNode.node?.data?._group);
  }


  getSubGridTemplate(rowNode: any): string {
    return this.getSubCols(rowNode)
      .map((col) => col.width || '1fr')
      .join(' ');
  }

  private tag(nodes: TreeNode[], depth = 0, group = ''): TreeNode[] {
    return nodes.map(n => {
      const g = depth === 1 ? (n.data?.caseName ?? '') : group;
      return {
        ...n,
        data: { ...n.data, _group: g },
        children: n.children ? this.tag(n.children, depth + 1, g) : undefined,
      };
    });
  }

  siblingIndex(rowNode: any) : number {
    const sibling = rowNode.parent?.children ?? rowNode.parent?.node?.children ?? [];
    return sibling.indexOf(rowNode.node);
  }

  // getSubCols(rowNode: any): SubTableColumn[] {
  //   const name: string = rowNode.parent?.data?.caseName ?? rowNode.parent?.node?.data?.caseName ?? '';
  //   return CASE_SUB_COLUMNS[name] ?? CASE_SUB_COLUMNS['Activity Notes'];
  // }

  // getSubCols(rowNode: any): SubTableColumn[] {
  //   const name = rowNode.parent?.data?.caseName ?? '';
  //   const cols = CASE_SUB_COLUMNS[name];
  //   if (!cols) console.warn(`No sub-columns defined for "${name}"`);
  //   return cols ?? [];
  // }

}

