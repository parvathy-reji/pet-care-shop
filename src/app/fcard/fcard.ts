import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fcard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './fcard.html',
  styleUrl: './fcard.css',
})
export class Fcard {}