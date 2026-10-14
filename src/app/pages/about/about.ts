import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { regionHighlights } from '../../shared/site-data';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly regionHighlights = regionHighlights;
}
