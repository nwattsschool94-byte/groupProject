import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-counselor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counselor.html',
  styleUrls: ['./counselor.css']
})
export class CounselorComponent implements OnInit {

  counselorName = '';
  clients: string[] = [];
  numClients = 0;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.getCounselorDashboard().subscribe({
      next: (res: any) => {
        this.counselorName = res.counselor;
        this.clients = res.clients;
        this.numClients = res.num_clients;
      },
      error: (err) => {
        console.error("Failed to load dashboard:", err);
      }
    });
  }
}
