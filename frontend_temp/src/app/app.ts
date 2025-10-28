import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { HomeComponent } from './home-component/home-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, HomeComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('frontend');
}
