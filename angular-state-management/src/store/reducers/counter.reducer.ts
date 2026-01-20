import { createReducer, on } from "@ngrx/store"
import { counterDecrementAction, counterIncrementAction, setCountValueAction } from "../actions/counter.action"

export interface counterState {
    counter: number,
    countValue: number;
}

export const initialState = {
    counter: 0,
    countValue: 1
}

export const counterReducer = createReducer(initialState, 
    on(counterIncrementAction, (state) => ({
        ...state, counter:state.counter + state.countValue
    })),
    on(counterDecrementAction, (state) => ({
        ...state, counter:state.counter - state.countValue
     })),
     on(setCountValueAction, (state, {countValue}) => ({
        ...state, countValue: countValue
     }))
)
