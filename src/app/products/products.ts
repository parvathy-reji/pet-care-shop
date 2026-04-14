import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products implements OnInit {

  products: any[] = []; // ✅ only once

  constructor(private api: ApiService) {} // ✅ correct name

  ngOnInit(): void {
    this.api.getProducts().subscribe((data: any[]) => { // ✅ use api + typed
      console.log(data);
      this.products = data;
    });
  }
}