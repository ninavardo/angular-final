import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Car } from '../models/car';

@Service()
export class CarService {
  private http = inject(HttpClient);
  apiUrl = 'http://127.0.0.1:8000/api';

  getCars(category?: string, search?: string, bestseller?: boolean): Observable<Car[]> {
    let params = new HttpParams();
    if (category) {
      params = params.set('category', category);
    }
    if (search) {
      params = params.set('search', search);
    }
    if (bestseller) {
      params = params.set('bestseller', '1');
    }
    return this.http.get<Car[]>(this.apiUrl + '/cars', { params });
  }

  getCar(slug: string): Observable<Car> {
    return this.http.get<Car>(this.apiUrl + '/cars/' + slug);
  }
}
