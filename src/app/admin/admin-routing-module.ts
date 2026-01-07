import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { ExerciseList } from './exercise-list/exercise-list';
import { UsersList } from './users-list/users-list';
import {  Requests } from './request-list/request-list';
import { ManageExercise } from './manage-exercise/manage-exercise';
import { AdminLayout } from './admin-layout/admin-layout';

const routes: Routes = [

    { path: '',
    component: AdminLayout,
    children: [

    { path: 'dashboard', component: Dashboard, title: 'Admin Dashboard' },

    { path: 'download-list', component: DownloadList, title: 'Download List' },
  
    { path: 'exercise-list', component: ExerciseList, title: 'Exercise List' },

    { path: 'users-list', component: UsersList, title: 'Users List' },

    { path: 'request-list', component: Requests, title: 'Client Request List' },

    { path: 'exercise/add', component: ManageExercise, title: 'Add Exercise' },

    { path: 'exercise/:id/edit', component: ManageExercise, title: 'Edit Exercise' },

  ] }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
