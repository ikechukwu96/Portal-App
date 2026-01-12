import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

interface User {
  email: string;
  photo?: string;
}

@Component({
  selector: 'app-home',
  standalone: true, // ✅ standalone component
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home {
}
