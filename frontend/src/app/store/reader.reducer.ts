import { createReducer, on } from '@ngrx/store';
import { readNow, clearReadingNow } from './reader.actions';
import { Item } from '../services/items.service';
export interface ReaderState { reading: Item[]; }
export const initialState: ReaderState = { reading: [] };
export const readerReducer = createReducer(
  initialState,
  on(readNow, (state, { item }) => {
    const exists = state.reading.find(r => r.id === item.id);
    return exists ? state : { ...state, reading: [...state.reading, item] };
  }),
  on(clearReadingNow, () => ({ reading: [] }))
);
