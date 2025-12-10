import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatComponent } from '../chat-component/chat-component';
import { VideoChatComponent } from '../video-chat/video-chat';
import { FormsModule } from '@angular/forms';
import { ProfileComponent } from '../profile/profile';
import { AuthComponent } from '../auth/auth';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { CounselorComponent } from '../counselor/counselor';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatComponent, VideoChatComponent,  ProfileComponent, AuthComponent, CounselorComponent],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css'],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('400ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('400ms ease-in', style({ transform: 'translateX(-100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class HomeComponent {
  currentPage: 'home' | 'chat' | 'video'| 'profile' | 'auth' | 'counselor' = 'home';

  showRegister = false;  // new property to toggle the form

  showCrisisChat = false;

  
  // ✅ Add this property for showing chat
  showChat = true; // set true to display chat immediately in hero overlay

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

toggleRegister() {
  this.showRegister = !this.showRegister;
}

questionStep = 1;
selectedMood = '';
selectedGoal = '';
moodMessage = '';

moods = [
  { emoji: "😀", label: "Happy" },
  { emoji: "😢", label: "Sad" },
  { emoji: "😫", label: "Stressed" },
  { emoji: "😄", label: "Excited" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😡", label: "Angry" }
];

// Goal choices
goals = [
  { label: "Feel better", icon: "💚" },
  { label: "Talk to someone", icon: "💬" },
  { label: "Learn coping skills", icon: "📘" },
  { label: "Calm down", icon: "🧘" },
  { label: "Get motivation", icon: "⚡" },
  { label: "Just explore", icon: "🔍" }
];

username = '';
email = '';
password = '';
message = ''; 

submitMood() {
  if (this.selectedMood) {
    const crisisMoods = ["Stressed", "Angry"];
    if (crisisMoods.includes(this.selectedMood)){
      this.showCrisisChat = true;
      return;
    }
    this.questionStep = 2; // slide to next question
  }
}

submitGoal() {
  if (this.selectedGoal) {
    
    this.moodMessage = `You selected mood: ${this.selectedMood} and goal: ${this.selectedGoal}`;
    // optionally, send data to backend here
    this.showRegister = true; // show register form after second question
  }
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

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('username');
  }

  // ✅ Add this logout
  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    this.currentPage = 'home';
  }

  onLoginSuccess(role: string) {
    console.log("LOGIN SUCCESS ROLE =", role);
  if (role === "counselor") {
    this.currentPage = "counselor";   // counselor dashboard page
  } else {
    this.currentPage = "profile";     // youth profile page
  }
}



}


