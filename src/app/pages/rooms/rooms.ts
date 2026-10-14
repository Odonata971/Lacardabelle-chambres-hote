import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RoomCard } from '../../shared/room-card/room-card';
import { accommodations, Accommodation } from '../../shared/site-data';

@Component({
  selector: 'app-rooms',
  imports: [NgOptimizedImage, RouterLink, RoomCard],
  templateUrl: './rooms.html',
  styleUrl: './rooms.scss',
})
export class Rooms {
  readonly accommodations = accommodations;
  private readonly route = inject(ActivatedRoute, { optional: true });
  readonly selected: Accommodation | undefined = accommodations.find(
    (item) => this.route?.snapshot.paramMap.get('slug') === item.slug,
  );
}
