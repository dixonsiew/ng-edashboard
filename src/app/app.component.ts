import { Component, Inject } from '@angular/core';
import { setTheme } from 'ngx-bootstrap/utils';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'nest-ng-e-dashboard';
  vx_scheme_code = '';

  constructor(
    private route: ActivatedRoute,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.route.queryParams.subscribe(params => {
      this.vx_scheme_code = params['vx_scheme_code'] == '' || !params['vx_scheme_code'] ? 'OCEAN' : params['vx_scheme_code'];
      this.initTheme();
    });
    setTheme('bs3');
  }

  initTheme() {
    let cookieTheme = this.getCookie('theme');
    if (cookieTheme === undefined) {
      this.document.cookie = `theme=${this.vx_scheme_code}`;
    }

    else if (this.vx_scheme_code !== cookieTheme) {
      this.document.cookie = `theme=${this.vx_scheme_code}`;
    }

    this.loadTheme();
  }

  loadTheme() {
    const theme = this.vx_scheme_code.toLowerCase();
    const themePath = `assets/css/vesalius-theme-${theme}.css`;
    const head = this.document.getElementsByTagName('head')[0];
    let themeLink = this.document.getElementById(
      'vesalius-theme'
    ) as HTMLLinkElement;
    if (themeLink) {
      themeLink.href = themePath;
    }
    
    else {
      const style = this.document.createElement('link');
      style.id = 'vesalius-theme';
      style.rel = 'stylesheet';
      style.type = 'text/css';
      style.href = themePath;

      head.appendChild(style);
    }
  }

  getCookie(name: string): string | undefined {
    let value = `; ${document.cookie}`;
    let parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift();
    }

    return undefined;
  }
}
