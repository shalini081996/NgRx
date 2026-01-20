import { createFeatureSelector, createSelector } from "@ngrx/store";
import { counterState } from "../reducers/counter.reducer";
export const counterStateSelector = createFeatureSelector<counterState>('counter');
export const counterSelector = createSelector(counterStateSelector, state => state.counter);