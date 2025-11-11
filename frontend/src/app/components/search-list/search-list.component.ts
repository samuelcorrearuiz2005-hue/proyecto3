import { Component } from '@angular/core';
import { ItemsService, Item } from '../../services/items.service';
import { AppSettingsService } from '../../services/app-settings.service';
import { Store } from '@ngrx/store';
import { readNow } from '../../store/reader.actions';

@Component({
  selector: 'app-search-list',
  templateUrl: './search-list.component.html'
})
export class SearchListComponent {
  query = '';
  results: Item[] = [];
  favoritesMap: Record<number, boolean> = {};
  constructor(private itemsService: ItemsService, private settings: AppSettingsService, private store: Store) {
    const favs = this.settings.getFavorites();
    favs.forEach((f: Item) => this.favoritesMap[f.id] = true);
  }
  onSearch() { this.itemsService.searchItems(this.query).subscribe(res => this.results = res); }
  toggleFavorite(item: Item) {
    const favs = this.settings.getFavorites();
    const exists = favs.find(f => f.id === item.id);
    if (exists) {
      const newFavs = favs.filter(f => f.id !== item.id);
      this.settings.setFavorites(newFavs);
      delete this.favoritesMap[item.id];
    } else {
      favs.push(item);
      this.settings.setFavorites(favs);
      this.favoritesMap[item.id] = true;
    }
  }
  leerAhora(item: Item) { this.store.dispatch(readNow({ item })); }
}
