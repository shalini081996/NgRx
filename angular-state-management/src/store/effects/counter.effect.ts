// import { createEffect, ofType } from "@ngrx/effects";
// import { Action } from "@ngrx/store";
// import { counterIncrementAction } from "../actions/counter.action";
// import { mergeMap } from "rxjs";

// export class counterEffects {
//     incrementCounter = createEffect(() => {
//         this.action.pipe(ofType(counterIncrementAction), mergeMap((counterValue) => {
//             counterIncrementAction({counterValue:counterValue.counterValue + 1})
//         })
//         )
//     })
//     constructor(private action: Action) {
        
//     }
// }