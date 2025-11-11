import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Proyecto3 - Búsqueda y Favoritos (Angular minimal)</h1>
    <app-settings></app-settings>
    <app-search-list></app-search-list>
    <app-favorites></app-favorites>
  `
})
export class AppComponent {}
