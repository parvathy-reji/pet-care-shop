import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
})
export class CardComponent implements OnInit {

  @Input() product: any;   // used in product list

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cd: ChangeDetectorRef   // ✅ important
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      console.log("ROUTE ID:", id);

      // ✅ Reset product (important for loading state)
      this.product = null;

      // ✅ If ID exists → detail page
      if (id) {
        this.api.getProductById(id).subscribe({
          next: (data: any) => {
            this.product = data;

            console.log("DIRECT PRODUCT:", this.product);

            // ✅ Force UI update (fix blank screen)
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