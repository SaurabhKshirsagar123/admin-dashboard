import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  users: User[] = [];
  searchText = '';
  statusFilter = '';
  isCollapsed = false;
  @Output() userSelected = new EventEmitter<User>();

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  selectUser(user: User) {
    this.userSelected.emit(user);
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

filteredUsers(): User[] {
  const search = this.searchText.toLowerCase().trim();
  const status = this.statusFilter.toLowerCase().trim();

  return this.users.filter(u => {
    const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();

    // Check search matches
    const matchesSearch =
      !search ||
      u.firstName.toLowerCase().includes(search) ||
      u.lastName.toLowerCase().includes(search) ||
      fullName.includes(search) ||
      u.email.toLowerCase().includes(search);

    // Check status matches (case-insensitive)
    const matchesStatus =
      !status || u.userStatus.toLowerCase() === status;

    return matchesSearch && matchesStatus;
  });
}


}
