import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PunchoutService {
  private apiUrl = `${environment.apiUrl}/punchout`;
  private sessionIdSubject = new BehaviorSubject<string | null>(null);
  public sessionId$ = this.sessionIdSubject.asObservable();

  constructor(private http: HttpClient) {}

  setupPunchout(setupData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/setup`, setupData);
  }

  getPunchoutSession(sessionId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/session/${sessionId}`);
  }

  completePunchout(cartId: string, buyerCookie: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/complete`, {
      cartId,
      buyerCookie,
    });
  }

  setSessionId(sessionId: string) {
    this.sessionIdSubject.next(sessionId);
  }

  getSessionId(): string | null {
    return this.sessionIdSubject.value;
  }

  isPunchoutMode(): boolean {
    return !!this.sessionIdSubject.value;
  }
}
