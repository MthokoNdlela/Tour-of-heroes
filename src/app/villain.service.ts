import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Villain } from './villain';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VillainService {

  private villainsUrl = 'api/villains';

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) { }

  getVillains(): Observable<Villain[]> {
    return this.http.get<Villain[]>(this.villainsUrl)
    .pipe(
      catchError(this.handleError<Villain[]>('getVillains', []))
    );
  }

  getVillain(id: number): Observable<Villain> {
    const url = `${this.villainsUrl}/${id}`;
    return this.http.get<Villain>(url).pipe(
      catchError(this.handleError<Villain>(`getVillain id=${id}`))
    );
  }

  addVillain(villain: Villain): Observable<Villain> {
    return this.http.post<Villain>(this.villainsUrl, villain, this.httpOptions).pipe(
      catchError(this.handleError<Villain>('addVillain'))
    );
  }

  deleteVillain(id: number): Observable<Villain> {
    const url = `${this.villainsUrl}/${id}`;
    
    return this.http.delete<Villain>(url, this.httpOptions).pipe(
      catchError(this.handleError<Villain>('deleteVillain'))
    );
  }

  updateVillain(villain: Villain): Observable<any> {
    return this.http.put(this.villainsUrl, villain, this.httpOptions).pipe(
      catchError(this.handleError<any>('updateVillain'))
    );
  }

  private handleError<T>(_operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      return of(result as T);
    };
  }
}
