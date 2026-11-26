import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Skills } from './pages/skills/skills';
import { Experience } from './pages/experience/experience';
import { Projects } from './pages/projects/projects';
import { Research } from './pages/research/research';
import { Certifications } from './pages/certifications/certifications';
import { Hobbies } from './pages/hobbies/hobbies';
import { Contact } from './pages/contact/contact';
import { ViewCertificate } from './pages/view-certificate/view-certificate';
import { ViewResume } from './pages/view-resume/view-resume';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'experience', component: Experience },
  { path: 'projects', component: Projects },
  { path: 'research', component: Research },
  { path: 'certifications', component: Certifications },
  { path: 'hobbies', component: Hobbies },
  { path: 'contact', component: Contact },
  { path: 'view-certificate', component: ViewCertificate },
  { path: 'view-resume', component: ViewResume },
  { path: '**', redirectTo: '' },
];
