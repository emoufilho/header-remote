import { createApplication } from '@angular/platform-browser';
import { VERSION } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Registra como Web Component para consumo pelo shell.
createApplication({ providers: appConfig.providers ?? [] })
  .then(app => {
    try {
      // eslint-disable-next-line no-console
      console.log('[header-remote] Angular version', VERSION.full);
    } catch {}
    const element = createCustomElement(AppComponent, { injector: app.injector });
    const tag = 'header-remote';
    if (!customElements.get(tag)) {
      customElements.define(tag, element);
      // eslint-disable-next-line no-console
      console.log('[header-remote] <header-remote> registrado');
    }
  })
  .catch(err => console.error('[header-remote] erro ao inicializar', err));
