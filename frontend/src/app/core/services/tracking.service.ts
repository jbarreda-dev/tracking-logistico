import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { TrackingResponse } from '../models/tracking.model';

@Injectable({
  providedIn: 'root',
})
export class TrackingService {
  private readonly apiUrl = 'http://localhost:3000/api/tracking';
  private readonly token = 'almo_tracking_token_2026';

  constructor(private readonly http: HttpClient) {}

  getTrackingByGuide(guide: string): Observable<TrackingResponse> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<TrackingResponse>(`${this.apiUrl}/${guide}`, {
      headers,
    });
  }
}