import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LottieComponent, AnimationOptions } from 'ngx-lottie';
import { SessionStore } from './application/state/session.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LottieComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly store = inject(SessionStore);

  protected readonly loaderOptions: AnimationOptions = {
    path: '/assets/animations/chips.json',
  };
}
