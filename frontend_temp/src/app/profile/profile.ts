import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent {
  username = 'Alex Johnson';
  email = 'alex@example.com';
  location = 'New York, USA';
  joinedDate = 'Oct 2025';
  isEditing = false;

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }
}
