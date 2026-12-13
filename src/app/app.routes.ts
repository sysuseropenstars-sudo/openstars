import { Routes } from '@angular/router';

const page = (path: string, pageId: string) => ({
  path,
  loadComponent: () =>
    import('./features/pages/content-page.component').then((m) => m.ContentPageComponent),
  data: { pageId },
});

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'stories/:slug',
    loadComponent: () => import('./features/stories/story-page.component').then((m) => m.StoryPageComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about-page.component').then((m) => m.AboutPageComponent),
  },
  {
    path: 'about/:section',
    loadComponent: () =>
      import('./features/about/about-page.component').then((m) => m.AboutPageComponent),
  },
  {
    path: 'programs',
    loadComponent: () =>
      import('./features/programs/programs-page.component').then((m) => m.ProgramsPageComponent),
  },
  {
    path: 'programs/:section',
    loadComponent: () =>
      import('./features/programs/programs-page.component').then((m) => m.ProgramsPageComponent),
  },
  {
    path: 'companies',
    loadComponent: () =>
      import('./features/companies/companies-page.component').then((m) => m.CompaniesPageComponent),
  },
  {
    path: 'companies/:slug',
    loadComponent: () =>
      import('./features/companies/company-page.component').then((m) => m.CompanyPageComponent),
  },
  {
    path: 'people',
    loadComponent: () => import('./features/people/people-page.component').then((m) => m.PeoplePageComponent),
  },
  {
    path: 'people/:slug',
    loadComponent: () => import('./features/people/person-page.component').then((m) => m.PersonPageComponent),
  },
  page('resources', 'resources'),
  page('resources/project-circle', 'project-circle'),
  {
    path: 'resources/newsletter',
    loadComponent: () =>
      import('./features/newsletter/newsletter-page.component').then((m) => m.NewsletterPageComponent),
  },
  page('resources/investors', 'investors'),
  page('resources/launch-news', 'launch-news'),
  {
    path: 'careers',
    loadComponent: () =>
      import('./features/careers/careers-page.component').then((m) => m.CareersPageComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page.component').then((m) => m.ContactPageComponent),
  },
  { path: '**', redirectTo: '' },
];
