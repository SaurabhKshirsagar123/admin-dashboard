import { Component } from '@angular/core';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
})
export class UserDetailsComponent {
  selectedUser: User | null = null;
  activeTab: string = 'info';

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  onUserSelected(user: any): void {
    this.selectedUser = user;
    // Optionally reset to info tab when new user is selected
    this.activeTab = 'info';
  }
}
