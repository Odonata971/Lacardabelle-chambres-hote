import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Accommodation, accommodations } from '../site-data';

@Component({
  selector: 'app-room-card',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './room-card.html',
  styleUrl: './room-card.scss',
})
export class RoomCard {
  accommodation = input<Accommodation>(accommodations[0]);
}
