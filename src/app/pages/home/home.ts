import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RoomCard } from '../../shared/room-card/room-card';
import { accommodations, events } from '../../shared/site-data';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink, RoomCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly accommodations = accommodations;
  readonly events = events;
}
