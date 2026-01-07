import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Pnf } from './pnf/pnf';
import { Programs } from './pages/programs/programs';
import { Guides } from './pages/guides/guides';
import { Exercises } from './pages/exercises/exercises';
import { Profile } from './pages/profile/profile';
import { ViewExercise } from './pages/view-exercise/view-exercise';
import { SavedExercise } from './pages/saved-exercise/saved-exercise';
import { Dashboard } from './admin/dashboard/dashboard';
import { DownloadList } from './admin/download-list/download-list';
import { ExerciseList } from './admin/exercise-list/exercise-list';
import { Contact } from './pages/contact/contact';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    // lazy loaded admin module
    { path: 'admin' , canActivate: [authGuard], loadChildren:() => import('./admin/admin-module').then(m => m.AdminModule) },

    { path: '', component: Home, title: 'Home' },

    { path: 'login', component: Login, title: 'Login' },

    { path: 'register', component: Register, title: 'Register' },

    { path: 'programs', component: Programs, title: 'Programs' },

    { path: 'guides', component: Guides, title: 'Guides' },

    { path: 'contact', component: Contact, title: 'Contact Us' },

    { path: 'exercises', component: Exercises, title: 'Exercises' },

    { path: 'profile', canActivate: [authGuard], component: Profile, title: 'Profile' },

    { path: 'exercise/:id/view', canActivate: [authGuard], component: ViewExercise, title: 'view Exercise' }, 

    { path: 'saved-exercise', canActivate: [authGuard], component: SavedExercise, title: 'Saved Exercises' },

    { path: '**', component: Pnf, title: 'Page Not Found' },

];
