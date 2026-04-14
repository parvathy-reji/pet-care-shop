import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../apiservice';

@Component({
  selector: 'app-scard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scard.html',
  styleUrls: ['./scard.css'],
})
export class Scard implements OnInit {

  service: any;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      console.log("SERVICE ID:", id);

      this.service = null;

      if (id) {
        this.api.getServiceById(id).subscribe({
          next: (data: any) => {
            this.service = data;

            console.log("SERVICE DATA:", this.service);

            this.cd.detectChanges();
          },
          error: (err) => {
            console.error("API ERROR:", err);
          }
        });
      }
      
    });

  }
}