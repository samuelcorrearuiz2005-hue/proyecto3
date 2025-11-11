import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ReaderState } from './reader.reducer';
export const selectReaderFeature = createFeatureSelector<ReaderState>('reader');
export const selectReadingNow = createSelector(selectReaderFeature, (state) => state.reading);
