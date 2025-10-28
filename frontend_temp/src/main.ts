import { bootstrapApplication } from '@angular/platform-browser';
import { ChatComponent } from './app/chat-component/chat-component';
import { HomeComponent } from './app/home-component/home-component';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';


bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // ✅ HttpClient available globally
  ]
}).catch(err => console.error(err));
