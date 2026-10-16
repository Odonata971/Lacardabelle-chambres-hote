import { Component, OnDestroy, OnInit, signal } from '@angular/core';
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
export class Home implements OnInit, OnDestroy {
  readonly accommodations = accommodations;
  readonly events = events;
  readonly photos = [
    { src: '/photos/devant-maison.jpg', alt: 'La maison d’hôtes vue depuis le jardin' },
    { src: '/photos/derriere-terasse.jpg', alt: 'La terrasse du gîte "Les Coquelicots"' },
    { src: '/photos/gite-canape-atre.jpg', alt: 'Salon chaleureux du gîte "Les Coquelicots"' },
    { src: '/photos/gite-chambre-verte.jpg', alt: 'Chambre verte des chambres d\'hôtes' },
  ];
  readonly activePhoto = signal(0);
  private carouselTimer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.carouselTimer = setInterval(() => this.nextPhoto(), 6000);
  }

  ngOnDestroy(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
    }
  }

  previousPhoto(): void {
    this.activePhoto.update((index) => (index - 1 + this.photos.length) % this.photos.length);
    this.restartCarousel();
  }

  nextPhoto(): void {
    this.activePhoto.update((index) => (index + 1) % this.photos.length);
  }

  selectPhoto(index: number): void {
    this.activePhoto.set(index);
    this.restartCarousel();
  }

  private restartCarousel(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
    }
    this.carouselTimer = setInterval(() => this.nextPhoto(), 6000);
  }
}
