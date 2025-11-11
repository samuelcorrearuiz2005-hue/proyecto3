import { Component, OnInit } from '@angular/core';
import { AppSettingsService } from '../../services/app-settings.service';
import { Item } from '../../services/items.service';
import { Store } from '@ngrx/store';
import { readNow } from '../../store/reader.actions';
import { selectReadingNow } from '../../store/reader.selectors';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html'
})
export class FavoritesComponent implements OnInit {
  favorites: Item[] = [];
  readingNow$: Observable<Item[]>;
  constructor(private settings: AppSettingsService, private store: Store) {
    this.readingNow$ = this.store.select(selectReadingNow);
  }
  ngOnInit(){ this.favorites = this.settings.getFavorites(); }
  leerAhora(item: Item){ this.store.dispatch(readNow({ item })); }
}
