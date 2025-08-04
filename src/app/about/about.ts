import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, RouterOutlet, CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
