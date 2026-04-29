import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './banner.html',
  styleUrls: ['./banner.scss']
})
export class Banner implements OnInit, OnDestroy {
  protected readonly imagens = [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073', // Tropical Paradise
    'https://images.unsplash.com/photo-1493246507139-91e8bef99c02?q=80&w=2070', // Snowy Mountains
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070', // Modern Cityscape (Dubai)
    'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1974'  // Santorini
  ];

  protected currentIndex = signal(0);
  private intervalId?: any;

  ngOnInit() {
    this.iniciarTrocaDeImagens();
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private iniciarTrocaDeImagens() {
    this.intervalId = setInterval(() => {
      this.currentIndex.update(idx => (idx + 1) % this.imagens.length);
    }, 7000); 
  }

  protected scrollToExplore() {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  }
}