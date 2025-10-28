import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatComponent } from '../chat-component/chat-component';
import { VideoChatComponent } from '../video-chat/video-chat';
import { FormsModule } from '@angular/forms';
import { ProfileComponent } from '../profile/profile';
import { AuthComponent } from '../auth/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatComponent, VideoChatComponent,  ProfileComponent, AuthComponent],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css']
})
export class HomeComponent {
  currentPage: 'home' | 'chat' | 'video'| 'profile' | 'auth' = 'home';

  
  goToProfile() {
    this.currentPage = 'profile';
  }

  goToChat() {
    this.currentPage = 'chat';
  }

  goToVideo() {
    this.currentPage = 'video';
  }

  showHome() {
    this.currentPage = 'home';
  }

  showAuth() {
  this.currentPage = 'auth';
}


  openHelp(type: string) {
  switch (type) {
    case 'counseling':
      alert('You selected Counseling. Visit your local counselor or mental health service.');
      break;
    case 'hotline':
      alert('You selected Hotlines. Call your local youth support hotline.');
      break;
    case 'online-resources':
      alert('You selected Online Resources. Check trusted websites for guidance.');
      break;
  }
}
}


