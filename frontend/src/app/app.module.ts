import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { SearchListComponent } from './components/search-list/search-list.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { SettingsComponent } from './components/settings/settings.component';
import { readerReducer } from './store/reader.reducer';

@NgModule({
  declarations: [
    AppComponent,
    SearchListComponent,
    FavoritesComponent,
    SettingsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    StoreModule.forRoot({ reader: readerReducer })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
