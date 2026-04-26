import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { MainComponent } from './components/main/main.component';
import { Component } from '@angular/core';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SprintsComponent } from './components/sprints/sprints.component';
import { DocumentsComponent } from './components/documents/documents.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent},
    { 
        path: 'main', 
        component: MainComponent, 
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
            }
            
        ]
    }
];