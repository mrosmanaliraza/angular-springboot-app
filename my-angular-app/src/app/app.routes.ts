import { Routes } from '@angular/router';
import { ParticipantCaaseComponent } from './pages/participant-caase/participant-caase.component';
import { StudentFormComponent } from './pages/student-form/student-form.component';
import { UserDataComponent } from './pages/user-data/user-data.component';
import { SearchCriteriaComponent } from './searchpage/search-criteria/search-criteria.component';
import { EducationComponent } from './pages/education/education.component';

export const routes: Routes = [
   { path: 'participant-case', component: ParticipantCaaseComponent},
   {path: 'student-form', component: StudentFormComponent},
   {path: 'user-data', component: UserDataComponent},
   { path: 'search-criteria', component: SearchCriteriaComponent },
   {path: 'education', component: EducationComponent}
    // {
    //     // path: 'case/:caseId', loadComponent: () => import('./components/case-detail/case-detail').then(m => m.CaseDetail),

    // },
];
