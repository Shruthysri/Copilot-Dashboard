import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CopilotUsage } from './copilot-usage.model';
 
@Injectable({
  providedIn: 'root',
})
export class MetricsService {
  private apiUrl = 'http://localhost:3000';
 
  constructor(private http: HttpClient) {}
 
  getCopilotUsage(): Observable<CopilotUsage> {
    console.log('requesting data');
    return this.http.get<CopilotUsage>(`${this.apiUrl}/usageData`);
  }
 
 
  getLanguageBreakdown(): Observable<any> {
    return this.http.get(`${this.apiUrl}/languageBreakdown`);
  }
 
 
  getActiveUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/activeUsers`);
  }
}
/*private readonly apiUrl = 'https://api.github.com/enterprises/ENTERPRISE/copilot/usage';
private readonly token = 'YOUR_GITHUB_TOKEN';
  constructor(private http: HttpClient) {}
 
  getCopilotUsage(token: string): Observable<CopilotUsage> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.token}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    });
 
    return this.http.get<CopilotUsage>(this.apiUrl, { headers });
  }
}*/
