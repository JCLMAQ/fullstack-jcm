import { Component, ChangeDetectionStrategy } from '@angular/core';
import { YouTubePlayer } from '@angular/youtube-player';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'lib-latest-video',
  imports: [YouTubePlayer, MatButton],
  template: `
    <youtube-player width="250" height="150" videoId="Irf4aZC3LPY" />
    <button mat-raised-button class="mt-4">Go to video analytics</button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    youtube-player ::ng-deep .youtube-player-placeholder {
      border-radius: 16px;
    }
  `,
})
export default class LatestVideoComponent {}
