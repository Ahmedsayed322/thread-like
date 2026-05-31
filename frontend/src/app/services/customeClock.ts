import { Injectable } from '@angular/core';
import { TimeagoClock } from 'ngx-timeago';
import { timer } from 'rxjs';

@Injectable()
export class CustomClock extends TimeagoClock {
  tick(then: number) {
    const diff = Math.abs(Date.now() - then) / 1000;
    if (diff < 3600) return timer(0, 60000);
    if (diff < 86400) return timer(0, 3600000);
    return timer(0, 3600000);
  }
}
