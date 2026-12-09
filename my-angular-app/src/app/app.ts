import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MainTabComponent } from './core/layout/main-tab.component';


interface TabItem {
  label: string;
  icon: string;
  routerLink: string;
}



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainTabComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('my-angular-app');
  //   userService = inject(ServicService);
// update(){
//   this.userService.updateFirstName("Faisal");
// }

}

