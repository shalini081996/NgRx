import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { counterSelector } from 'src/store/selectors/counter.selector';

@Component({
  selector: 'app-counter-view',
  templateUrl: './counter-view.component.html',
  styleUrls: ['./counter-view.component.scss']
})
export class CounterViewComponent {
  counter = this.store.select(counterSelector);
  constructor(
    private store:Store
  ) {}
}
