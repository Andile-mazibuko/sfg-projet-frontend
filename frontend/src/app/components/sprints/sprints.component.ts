import { Component, Input, OnInit } from '@angular/core';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
@Component({
  selector: 'app-sprints',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTreeModule, CommonModule, MatFormFieldModule,MatInputModule,MatSelectModule],
  templateUrl: './sprints.component.html',
  styleUrl: './sprints.component.scss',
})
export class SprintsComponent implements OnInit {

  @Input() isFullScreen!: boolean
  dummySprints: any = {
    project: 'Online Banking System',
    sprints: [
      {
        id: 0,
        name: 'Account Setup & Secure Access',
        durationDays: 10,
        stories: [
          {
            id: 0,
            role: 'Customer',
            feature: 'Account Setup',
            userStory:
              'As a Customer, I want to create a new user account, so I can access online banking services.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Authentication',
            userStory:
              'As a Customer, I want to securely log in using my registered email and password, so I can access my personal banking dashboard.',
            sprint: null,
          },
          {
            id: 0,
            role: 'System',
            feature: 'Security',
            userStory:
              'As a System, I want to encrypt all data transmitted between the user and the server, so that sensitive financial information is protected.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Account Overview',
            userStory:
              'As a Customer, I want to view my current account balance, so I know how much money I have.',
            sprint: null,
          },
        ],
        priority: 'HIGH',
        order: 1,
      },
      {
        id: 0,
        name: 'Essential Security & Basic Overview',
        durationDays: 10,
        stories: [
          {
            id: 0,
            role: 'Customer',
            feature: 'Authentication',
            userStory:
              'As a Customer, I want to be able to reset my forgotten password, so I can regain access to my account.',
            sprint: null,
          },
          {
            id: 0,
            role: 'System',
            feature: 'Auditing',
            userStory:
              'As a System, I want to log all financial transactions, so that there is an auditable record of all activities.',
            sprint: null,
          },
          {
            id: 0,
            role: 'System',
            feature: 'Security',
            userStory:
              'As a System, I want robust password policies to be enforced during account creation and password changes, so that user accounts are more secure.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Account Overview',
            userStory:
              'As a Customer, I want to view a summary of my recent transactions on my dashboard, so I can quickly see recent activity.',
            sprint: null,
          },
        ],
        priority: 'HIGH',
        order: 2,
      },
      {
        id: 0,
        name: 'Internal Transfers & Admin Control',
        durationDays: 10,
        stories: [
          {
            id: 0,
            role: 'Customer',
            feature: 'Fund Transfer',
            userStory:
              'As a Customer, I want to transfer funds to another account within the same bank, so I can send money to family or friends easily.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Admin',
            feature: 'User Management',
            userStory:
              "As an Admin, I want to deactivate a user's account, so I can maintain system security and compliance.",
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Profile Management',
            userStory:
              'As a Customer, I want to securely change my password from within my account settings, so I can update my credentials if needed.',
            sprint: null,
          },
        ],
        priority: 'MEDIUM',
        order: 3,
      },
      {
        id: 0,
        name: 'External Transfers & Detailed History',
        durationDays: 10,
        stories: [
          {
            id: 0,
            role: 'Customer',
            feature: 'Fund Transfer',
            userStory:
              'As a Customer, I want to transfer funds to an external bank account, so I can pay bills or send money outside my bank.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Account Overview',
            userStory:
              'As a Customer, I want to view my detailed transaction history, so I can track my spending and income.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Fund Transfer',
            userStory:
              'As a Customer, I want to receive a confirmation message after completing a fund transfer, so I know the transaction was successful.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Profile Management',
            userStory:
              'As a Customer, I want to update my personal contact information (e.g., address, phone number), so my bank records are accurate.',
            sprint: null,
          },
        ],
        priority: 'MEDIUM',
        order: 4,
      },
      {
        id: 0,
        name: 'Admin Monitoring & Customer Alerts',
        durationDays: 7,
        stories: [
          {
            id: 0,
            role: 'Admin',
            feature: 'User Management',
            userStory:
              'As an Admin, I want to view a list of all active and deactivated user accounts, so I can monitor system usage and status.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Notifications',
            userStory:
              'As a Customer, I want to receive email notifications for large transactions or security alerts, so I am immediately aware of important account activity.',
            sprint: null,
          },
          {
            id: 0,
            role: 'Customer',
            feature: 'Performance',
            userStory:
              'As a Customer, I want the system to respond within 2 seconds for all my actions, so I have a smooth and efficient banking experience.',
            sprint: null,
          },
        ],
        priority: 'LOW',
        order: 5,
      },
    ],
  };

  priorities: any[] = [
    ...new Set(this.dummySprints.sprints.map((s: any) => s.priority)),
  ];

  categorised_sprints: any[] = [
    {
      priority: 'High',
      data: this.dummySprints.sprints.filter((s: any) => s.priority == 'HIGH'),
    },
    {
      priority: 'Medium',
      data: this.dummySprints.sprints.filter(
        (s: any) => s.priority == 'MEDIUM',
      ),
    },
    {
      priority: 'Low',
      data: this.dummySprints.sprints.filter((s: any) => s.priority == 'LOW'),
    },
  ];
  // high_priority: any[] = this.dummySprints.sprints.filter((s: any) => s.priority = "HIGH")
  ngOnInit(): void {
    if(this.isFullScreen == undefined){
      this.isFullScreen = true;
    }
  }
}
