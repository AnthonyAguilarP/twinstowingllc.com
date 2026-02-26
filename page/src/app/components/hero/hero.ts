import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero-carousel" id="inicio">
      <div class="carousel-slides">
        <div *ngFor="let slide of slides; let i = index" 
             class="carousel-slide" 
             [class.active]="currentSlide === i">
          <img [src]="slide.image" [alt]="slide.titleLine1" class="carousel-image">
          <div class="hero-gradient"></div>
          <div class="hero-content-wrapper">
            <div class="container">
              <div class="hero-content">
                <div class="hero-badge">
                  <i class="fas" [ngClass]="slide.badgeIcon"></i>
                  <span>{{ slide.badgeText }}</span>
                </div>
                <h1 class="hero-title">
                  <span class="title-line">{{ slide.titleLine1 }}</span>
                  <span class="title-line highlight">{{ slide.titleLine2 }}</span>
                  <span class="title-line">{{ slide.titleLine3 }}</span>
                </h1>
                <p class="hero-text">{{ slide.description }}</p>
                <div class="hero-actions">
                  <a href="#empresa" class="btn btn-primary hero-btn">
                    <span>Conocer Más</span>
                    <i class="fas fa-arrow-right"></i>
                  </a>
                  <div class="hero-contact">
                    <a href="tel:+19522564052" class="contact-btn">
                      <i class="fas fa-phone"></i>
                    </a>
                    <div class="contact-info-hero">
                      <span class="contact-label">¡Llámanos ahora!</span>
                      <span class="contact-number">+1 952-256-4052</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button class="carousel-control prev" (click)="prevSlide()">
        <i class="fas fa-chevron-left"></i>
      </button>
      <button class="carousel-control next" (click)="nextSlide()">
        <i class="fas fa-chevron-right"></i>
      </button>
      
      <div class="carousel-indicators">
        <span *ngFor="let slide of slides; let i = index" 
              class="indicator" 
              [class.active]="currentSlide === i"
              (click)="goToSlide(i)"></span>
      </div>
    </section>
  `,
  styles: [`
    .hero-carousel {
      position: relative;
      height: 100vh;
      width: 100%;
      overflow: hidden;
      margin-top: calc(-1 * var(--header-height));
    }
    .carousel-slides {
      height: 100%;
      width: 100%;
    }
    .carousel-slide {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 1s ease-in-out;
      display: flex;
      align-items: center;
    }
    .carousel-slide.active {
      opacity: 1;
      z-index: 1;
    }
    .carousel-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.5);
    }
    .hero-gradient {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7));
    }
    .hero-content-wrapper {
      position: absolute;
      width: 100%;
      z-index: 2;
      color: white;
    }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 140, 0, 0.2);
      border: 1px solid var(--secondary-orange);
      padding: 0.5rem 1rem;
      border-radius: 50px;
      margin-bottom: 1.5rem;
    }
    .hero-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 2rem;
    }
    .title-line {
      display: block;
    }
    .highlight {
      color: var(--secondary-orange);
    }
    .hero-text {
      font-size: 1.25rem;
      max-width: 600px;
      margin-bottom: 2.5rem;
      opacity: 0.9;
    }
    .hero-actions {
      display: flex;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .hero-contact {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .contact-btn {
      width: 50px;
      height: 50px;
      background: var(--secondary-orange);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      text-decoration: none;
      animation: pulse 2s infinite;
    }
    .contact-info-hero {
      display: flex;
      flex-direction: column;
    }
    .contact-label {
      font-size: 0.875rem;
      opacity: 0.8;
    }
    .contact-number {
      font-size: 1.25rem;
      font-weight: 700;
    }
    .carousel-control {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255,255,255,0.1);
      border: none;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      color: white;
      cursor: pointer;
      z-index: 10;
      transition: background 0.3s;
    }
    .carousel-control:hover {
      background: var(--secondary-orange);
    }
    .prev { left: 30px; }
    .next { right: 30px; }
    .carousel-indicators {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      z-index: 10;
    }
    .indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      cursor: pointer;
      transition: all 0.3s;
    }
    .indicator.active {
      background: var(--secondary-orange);
      width: 30px;
      border-radius: 10px;
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(255, 140, 0, 0.4); }
      70% { box-shadow: 0 0 0 15px rgba(255, 140, 0, 0); }
      100% { box-shadow: 0 0 0 0 rgba(255, 140, 0, 0); }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private interval: any;

  slides = [
    {
      image: 'hero1.jpeg',
      badgeIcon: 'fa-map-marker-alt',
      badgeText: 'En Eagan, Minnesota',
      titleLine1: 'TWINS',
      titleLine2: 'TOWING',
      titleLine3: 'LLC',
      description: 'Nos enorgullece ofrecer servicios rápidos, confiables y profesionales en la carretera.'
    },
    {
      image: 'hero2.jpeg',
      badgeIcon: 'fa-clock',
      badgeText: 'Servicio 24/7',
      titleLine1: 'Asistencia',
      titleLine2: 'Vial',
      titleLine3: 'Profesional',
      description: 'Estamos listos para ayudarte en cualquier momento, con la rapidez y seguridad que necesitas.'
    },
    {
      image: 'hero3.jpeg',
      badgeIcon: 'fa-dollar-sign',
      badgeText: 'Dinero por tu Chatarra',
      titleLine1: 'Vendemos',
      titleLine2: 'Tu Auto',
      titleLine3: 'Viejo',
      description: 'Obtén el mejor precio por tu vehículo viejo o dañado, de forma rápida y sin complicaciones.'
    }
  ];

  ngOnInit() {
    this.startAutoplay();
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  startAutoplay() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    clearInterval(this.interval);
    this.startAutoplay();
  }
}
