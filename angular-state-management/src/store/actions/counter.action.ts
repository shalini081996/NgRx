import { createAction, props } from "@ngrx/store";

export const counterIncrementAction = createAction('increment');
export const counterDecrementAction = createAction('decrement');
export const setCountValueAction = createAction('setCountValue', props<{countValue: number}>() );