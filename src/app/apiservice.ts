import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:3000/products';
  private serviceUrl = 'http://localhost:3000/services';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getProductById(id: string) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getServices() {
    return this.http.get<any[]>(this.serviceUrl);
  }
  getServiceById(id: any) {
  return this.http.get(`http://localhost:3000/services/${id}`);
}
}