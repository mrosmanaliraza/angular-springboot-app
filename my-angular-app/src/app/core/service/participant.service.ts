import { httpResource } from '@angular/common/http';
import { computed, Injectable, Service } from '@angular/core';
import { ParticipantCase } from '../models/case.model';
import { item } from '@primeuix/themes/aura-compat/breadcrumb';
import { TreeNode } from 'primeng/api';



@Injectable({
    providedIn: 'root'
})
export class ParticipantService {

    participantResourse = httpResource<ParticipantCase[]>(
        () => 'assets/participantCase.json',
        { defaultValue: [] }
    )


    readonly caseList = computed(() => this.participantResourse.value().map((item) => item.data));
    readonly allParticipant = computed(() => this.participantResourse.value.asReadonly());
    readonly treeNode = this.participantResourse.value.asReadonly();
    readonly error = this.participantResourse.error;
    readonly loadOnly = this.participantResourse.isLoading;


    //  Crete caseList Map Array
    //    readonly caselist = computed(
    //     () => this.participantResources.value().map((item) => ({
    //       caseId: item.data?.caseId ?? 'N/A',
    //       caseName: item.data?.caseName ?? 'Unamed',
    //       caseType: item.data?.caseType ?? 'Unnamed'
    //  }))
    // );

    readonly caseSearch = computed(() =>
        this.participantResourse.value().map((item) => ({
            caseId: item.data.caseId ?? 'N/A',
            caseName: item.data?.caseName ?? 'Unamed',
            caseType: item.data?.caseType ?? 'Unnamed',
        }))
    );

    readonly caseTree = computed<TreeNode[]>(() =>
    this.participantResourse.value().map((item) => ({
      ...item,
      data: {
        ...item.data,
        caseId: String(item.data?.caseId ?? 'N/A'),
        caseName: String(item.data?.caseName ?? 'Unnamed'),
        caseType: String(item.data?.caseType ?? 'Unnamed'),
      },
    }))
  );
}
