import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ IMPORTANT
import { RouterModule } from '@angular/router';   // ✅ ADD THIS

import { ApiService } from '../apiservice';

@Component({
  selector: 'app-services',
  standalone: true,              // ✅ if using standalone
  imports: [CommonModule,RouterModule],       // ✅ FIX ngFor error
  templateUrl: './services.html',
  styleUrls: ['./services.css']  // ✅ FIX typo
})
export class Services {

  services: any[] = [];   // ✅ correct variable

  constructor(private api: ApiService) {}

 ngOnInit(): void {
  this.api.getServices().subscribe((data: any[]) => {
    console.log(data);
    this.services = data;
  });
}
}