import {
  ChangeDetectionStrategy,
  Component,
  inject,
  // NgZone,
  OnInit,
  signal,
} from '@angular/core';

import { InfoMessageComponent } from '../info-message/info-message.component';

@Component({
  selector: 'app-counter',
  standalone: true,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
  imports: [InfoMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent implements OnInit {
  // rerun when any signal changes,  any event occur in this ir its child component or any of its input changes or change detection triggered manually
  // private zone = inject(NgZone);
  ngOnInit() {
    setTimeout(() => {
      this.count.set(0);
    }, 4000);

    // this.zone.runOutsideAngular(() => {
    //   setTimeout(() => {
    //     console.log('time expired!!!');
    //   }, 5000);
    // });
    //// as there is no zone js i dont need it any more
    setTimeout(() => {
      console.log('time expired!!!');
    }, 5000);
  }
  count = signal(0);

  get debugOutput() {
    console.log('[Counter] "debugOutput" binding re-evaluated.');
    return 'Counter Component Debug Output';
  }

  onDecrement() {
    this.count.update((prevCount) => prevCount - 1);
  }

  onIncrement() {
    this.count.update((prevCount) => prevCount + 1);
  }
}
