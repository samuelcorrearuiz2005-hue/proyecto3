import { Component } from '@angular/core';
import { AppSettingsService } from '../../services/app-settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  username = '';
  constructor(private settings: AppSettingsService) { this.username = this.settings.getUsername() || ''; }
  save() { this.settings.setUsername(this.username); alert('Nombre guardado'); }
}
