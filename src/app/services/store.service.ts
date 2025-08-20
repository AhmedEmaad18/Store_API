import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private apiUrl = 'https://innovationksa.ddns.net:5106/XtraAndPOS_Store';
  
  constructor(private http: HttpClient, private authService: AuthService) { }

 private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`,
      'Content-Type': 'application/json'
    });
  }
  getPagedItems(pageNumber: number, pageSize: number, searchTerm: string = ''): Observable<any> {
    const headers =this.getAuthHeaders();
    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize)
      .set('searchTerm', searchTerm);
    return this.http.get(`${this.apiUrl}/GetPagedItems`, { headers, params });
  }

  getItemById(id: number): Observable<any> {

    const headers =this.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/GetItemById?Id=${id}`, { headers})
      .pipe(
        map(res => res.Obj?.item || null),
        catchError(err => {
          console.error('Error fetching item', err);
          return of(null);
        })
      );
  }

}
