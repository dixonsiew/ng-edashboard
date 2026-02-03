import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/appointment`;
  }

  getStatistics(env: string, compname: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_comp_name', compname)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/statistics`, { params: prm });
  }

  getStatisticsPopup(env: string, compname: string, type: string, dt: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_comp_name', compname)
      .set('sDate', dt)
      .set('sType', type)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/statistics-popup`, { params: prm });
  }
}
