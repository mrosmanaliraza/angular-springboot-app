import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet, Router, RouterLink, NavigationEnd } from '@angular/router';
import { event } from '@primeuix/themes/aura-compat/timeline';
import { TabsModule } from 'primeng/tabs';
import { filter, map } from 'rxjs';

interface TabItem {
  label: string;
  icon: string;
  routerLink: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, TabsModule],
  selector: 'app-main-tab',
  styleUrl: './main-tab.component.css',
  templateUrl: './main-tab.component.html',
  standalone: true
})
export class MainTabComponent {

  private router = inject(Router);
  // tabsNavigation: TabItem[] = [];





  tabsNavigation = signal<TabItem[]>([
    { label: 'User Form', icon: 'pi pi-user', routerLink: '/user-data' },
    { label: 'Education', icon: 'pi pi-book', routerLink: '/education' },
    { label: 'Participant', icon: 'pi pi-users', routerLink: '/participant-case' },
    { label: 'Student Form', icon: 'pi pi-user-edit', routerLink: '/student-form' },
    { label: 'Search Criteria', icon: 'pi pi-search', routerLink: '/search-criteria' }
  ]);



  activeRouter = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );













  // this.activeRoute = this.router.url;

  // this.router.events
  //   .pipe(filter((event) => event instanceof NavigationEnd))
  //   .subscribe((event: NavigationEnd) => {
  //     this.activeRoute = event.urlAfterRedirects;
  //   });





}