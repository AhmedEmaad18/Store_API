import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, map, Observable, of } from 'rxjs';
import { CachedItem, CachedPage, ItemDetail, ItemSummary } from '../model/models';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private apiUrl = 'https://innovationksa.ddns.net:5106/XtraAndPOS_Store';
  private pageCache = new Map<string, CachedPage>();
  private itemCache = new Map<number, CachedItem>();

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`,
      'Content-Type': 'application/json'
    });
  }

  getPagedItems(
    pageNumber: number,
    pageSize: number,
    searchTerm: string = ''
  ): Observable<{ items: ItemSummary[]; totalCount: number }> {
    const cacheKey = `${pageNumber}-${pageSize}-${searchTerm}`;
    const now = Date.now();

    const cached = this.pageCache.get(cacheKey);
    if (cached && cached.expiry > now) return of(cached.data);
    if (cached) this.pageCache.delete(cacheKey);

    const headers = this.getAuthHeaders();
    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize)
      .set('searchTerm', searchTerm);

    return this.http.get<any>(`${this.apiUrl}/GetPagedItems`, { headers, params }).pipe(
      map(res => {
        const data = {
          items: res.Obj?.PagedResult?.map((item: any) => ({
            Id: item.Id,
            NameAr: item.NameAr,
            Price: item.ItemUnits?.[0]?.Price || 0
          })) || [],
          totalCount: res.Obj?.TotalCount || 0
        };
        this.pageCache.set(cacheKey, { data, expiry: now + 5 * 60 * 1000 });
        return data;
      }),
      catchError(() => of({ items: [], totalCount: 0 }))
    );
  }

  getItemById(id: number): Observable<ItemDetail | null> {
    const now = Date.now();
    const cached = this.itemCache.get(id);

    if (cached && cached.expiry > now) return of(cached.data);
    if (cached) this.itemCache.delete(id);

    const headers = this.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/GetItemById?Id=${id}`, { headers }).pipe(
      map(res => {
        const item = res.Obj?.item || null;
        if (item) this.itemCache.set(id, { data: item, expiry: now + 5 * 60 * 1000 });
        return item;
      }),
      catchError(() => of(null))
    );
  }
}
