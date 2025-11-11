import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Item { id: number; title: string; content: string; }

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private base = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}
  searchItems(query: string): Observable<Item[]> {
    const params = new HttpParams().set('search', query || '');
    return this.http.get<Item[]>(`${this.base}/items`, { params });
  }
}
