import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { FloatingButtons } from './core/components/floating-buttons/floating-buttons';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FloatingButtons],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('nv-tour');
  private router = inject(Router);
  private observer: IntersectionObserver | null = null;

  ngOnInit() {
    this.setupScrollReveal();
    
    // Initial check
    setTimeout(() => this.initRevealElements(), 500);

    // Re-init on every navigation with multiple attempts
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      // First attempt
      this.initRevealElements();
      
      // Second attempt after a short delay for DOM rendering
      setTimeout(() => this.initRevealElements(), 200);
      
      // Third attempt just in case
      setTimeout(() => this.initRevealElements(), 1000);
    });
  }

  private setupScrollReveal() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          this.observer?.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px' 
    });
  }

  private initRevealElements() {
    if (!this.observer) return;
    
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => {
      if (!el.classList.contains('reveal-active')) {
        this.observer?.observe(el);
      }
    });
  }
}
