import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { MainComponent } from './components/main/main.component';
import { Component } from '@angular/core';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SprintsComponent } from './components/sprints/sprints.component';
import { DocumentsComponent } from './components/documents/documents.component';
import { authGuard } from './auth/auth.guard';
import { UserstoriesComponent } from './components/userstories/userstories.component';
import { TestCasesComponent } from './components/test-cases/test-cases.component';

export const routes: Routes = [
    { path: '', component: LoginComponent},
    { path: 'login', component: LoginComponent},
    { 
        path: 'main', 
        component: MainComponent, 
        canActivate: [authGuard],
        children: [
            {
                path: '', redirectTo: 'dashboard', pathMatch: 'full'
            },
            {
                path: 'dashboard', component: DashboardComponent
            },
            {
                path: 'sprints', component: SprintsComponent
            },
            {
                path: 'documents', component: DocumentsComponent
            },
            {
                path: 'user-stories', component: UserstoriesComponent
            },
             {
                path: 'test-cases', component: TestCasesComponent
            },
            
            
        ]
    }
];