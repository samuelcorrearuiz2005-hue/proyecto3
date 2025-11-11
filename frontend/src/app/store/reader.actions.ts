import { createAction, props } from '@ngrx/store';
import { Item } from '../services/items.service';
export const readNow = createAction('[Reader] Read Now', props<{ item: Item }>());
export const clearReadingNow = createAction('[Reader] Clear');
