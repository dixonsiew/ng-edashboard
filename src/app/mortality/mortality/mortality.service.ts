import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class MortalityService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/mortality`;
  }

  getLookupGender(env: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/lookup/gender`, { params: prm });
  }

  getMortality(env: string, year: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sYear', year)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/total-death`, { params: prm });
  }

  getTotalDeathGender(env: string, year: string, gender: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sYear', year)
      .set('sGender', gender)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/total-death-gender`, { params: prm });
  }

  getTotalDeathCountGender(env: string, year: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sYear', year)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/total-death-count-gender`, { params: prm });
  }

  getTotalDeathCase(env: string, year: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sYear', year)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/total-death-case`, { params: prm });
  }
}
