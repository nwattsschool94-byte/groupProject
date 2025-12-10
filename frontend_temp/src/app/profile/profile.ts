import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent {
  username = 'Alex Johnson';
  email = 'alex@example.com';
  location = 'New York, USA';
  friends: string[]=[];
  joinedDate = 'Oct 2025';
  isEditing = false;
  showChat = false;

// ✅ ADD THESE TWO LINES RIGHT HERE
showFriends = false;

toggleFriends() {
  this.showFriends = !this.showFriends;
}

   @Output() goVideo = new EventEmitter<void>(); // <-- event emitter
   @Output() goChat = new EventEmitter<void>();

  constructor(private authService: AuthService) {}

ngOnInit() {
  const storedUsername = localStorage.getItem('username');
  const storedEmail = localStorage.getItem('email');

  if (storedUsername) this.username = storedUsername;
  if (storedEmail) this.email = storedEmail;

  this.loadFriends();

  if (storedUsername) {
    const savedPosts = localStorage.getItem(`posts_${storedUsername}`);
    if (savedPosts) {
      this.posts = JSON.parse(savedPosts);
    }
  }
}

  

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  
  logout() {
    this.authService.logout();
    // Clear UI
    this.username = 'Guest';
    this.email = 'Not logged in';
    this.friends = [];
  }

  goToVideoChat() {
    this.goVideo.emit();
  }

  goToChat() {
  this.goChat.emit();
}

newPost = '';
posts: string[] = [];

addPost() {
  if (this.newPost.trim()) {
    this.posts.unshift(this.newPost.trim());
    this.newPost = '';
    localStorage.setItem(`posts_${this.username}`, JSON.stringify(this.posts));
  }
}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('username'); // true if logged in
  }

loadFriends() {
  this.authService.getProfile().subscribe({
    next: (res: any) => {
      this.friends = res.friends || [];
    },
    error: (err: any) => {
      console.error('Failed to load profile:', err);
    }
  });
}

newFriendUsername = '';
friendMessage = '';


addFriend() {
  const username = this.newFriendUsername.trim();
  if (!username) {
    this.friendMessage = 'Please enter a username.';
    return;
  }

  this.authService.addFriend(username).subscribe({
    next: (res: any) => {
      this.friendMessage = res.message;
      this.loadFriends(); // refresh friend list
      this.newFriendUsername = '';
    },
    error: (err: any) => {
      this.friendMessage = err.error.error || 'Failed to add friend.';
    }
  });
}


removeFriend(friendUsername: string) {
  this.authService.removeFriend(friendUsername).subscribe({
    next: (res: any) => {
      this.friendMessage = res.message;
      this.loadFriends(); // refresh friend list
    },
    error: (err: any) => {
      this.friendMessage = err.error.error || 'Failed to remove friend.';
    }
  });
}



openCounselorChat() {
  this.authService.connectToCounselor().subscribe({
    next: (res: any) => {
      console.log("Connected to counselor:", res.counselor);
      this.showChat = true;  // Now open chat window
    },
    error: (err) => {
      alert(err.error.error || "Failed to connect to counselor");
    }
  });
}



chatWithFriend(friend: string) {
  console.log("Starting chat with:", friend);

  // later you can pass the friend name to chat component
  this.goChat.emit();
}

}

