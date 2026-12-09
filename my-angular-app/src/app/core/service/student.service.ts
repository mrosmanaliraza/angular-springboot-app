import { HttpBackend, HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Injectable, Service, signal } from '@angular/core';
import { StudentData } from '../models/student-data.model';
import { ThemeService } from '@primeuix/themes';
import { parse } from 'postcss';
import { rxResource } from '@angular/core/rxjs-interop';
import { map, switchMap, timeInterval, timer } from 'rxjs';
import { enviroment} from '../../environments/enviroment';
import ba from '@angular/common/locales/ba';
// import { StudentData } from '../../core/models/student-data.model';

@Injectable({ providedIn: 'root' })
export class StudentService {

 private readonly http = inject(HttpClient);
 private  readonly baseUrl = `${enviroment.apiUrl}/students`;

   // httpResorce
    studentResource = httpResource<StudentData[]> (
     () => this.baseUrl,
     { 
        defaultValue:  [],
         parse: (res: any) => (Array.isArray(res) ? res : (res?.students ?? []))
    }
    );
         
       readonly isLoading = this.studentResource.isLoading;
       readonly error = this.studentResource.error;

    readonly studentData = computed(() =>
    this.studentResource.value().map((item) => ({
      ...item,
      studentFullName: `${item.firstName} ${item.lastName}`
    }))
  );


  // rxResource
 readonly searchQuerry = signal('');

 readonly searchResult = rxResource ({
   params: () => this.searchQuerry(),
   defaultValue:[],
   stream: ({params: query})  =>
    timer(300).pipe (
      switchMap(() => this.http.get<any>('assets/data/student.json?q=${query}')),
    map((res) => (Array.isArray(res) ? res: (res?.students) ?? []))
    )


  });

}
