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
  page('about', 'about'),
  page('about/charter', 'charter'),
  page('about/what-happens', 'what-happens'),
  page('about/faq', 'faq'),
  page('programs', 'programs'),
  page('programs/venture-studio', 'venture-studio'),
  page('programs/organisations', 'organisations'),
  page('programs/high-schools', 'high-schools'),
  page('companies', 'companies'),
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
  page('careers', 'careers'),
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page.component').then((m) => m.ContactPageComponent),
  },
  { path: '**', redirectTo: '' },
];
