import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { counterDecrementAction, counterIncrementAction, setCountValueAction } from 'src/store/actions/counter.action';

@Component({
  selector: 'app-counter-action',
  templateUrl: './counter-action.component.html',
  styleUrls: ['./counter-action.component.scss']
})
export class CounterActionComponent {

  constructor(private store: Store) {
    this.store.dispatch(setCountValueAction({countValue:2}))
  }
  increment() {
    this.store.dispatch(counterIncrementAction())
  }

  decrement() {
    this.store.dispatch(counterDecrementAction())
  }
}
