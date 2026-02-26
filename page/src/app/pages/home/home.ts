import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent],
  template: `
    <app-hero></app-hero>

    <!-- About Section -->
    <section class="about section-padding" id="empresa">
      <div class="container">
        <div class="about-content">
          <div class="about-images">
            <div class="about-img-main">
              <img src="1.jpg" alt="TWINS TOWING LLC" class="reveal-img">
            </div>
            <div class="experience-badge fade-in">
              <div class="experience-number">10+</div>
              <p>Años de experiencia</p>
            </div>
          </div>
          
          <div class="about-text">
            <div class="section-header">
              <span class="section-subtitle fade-in">En Eagan, Minnesota</span>
              <h2 class="section-title">
                <span>TWINS TOWING</span>
                <span class="highlight"> LLC</span>
              </h2>
            </div>
            
            <div class="about-description fade-in">
              <p class="quote">
                "Cada servicio que ofrezco está respaldado por la experiencia y el conocimiento necesarios para garantizar que tu vehículo esté en buenas manos."
              </p>
            </div>
            
            <div class="about-text-content fade-in">
              <p>Nos comprometemos a brindar un servicio <strong>rápido, eficiente y honesto</strong>. 
              Con más de 10 años de experiencia, trabajamos incansablemente para garantizar que cada cliente reciba el mejor trato posible.</p>
            </div>
            
            <div class="about-features fade-in">
              <div class="feature-item">
                <i class="fas fa-shield-alt"></i>
                <span>Servicio Confiable</span>
              </div>
              <div class="feature-item">
                <i class="fas fa-clock"></i>
                <span>Disponible 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="services section-padding" id="servicios">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Nuestros <span class="highlight">Servicios</span></h2>
          <p class="section-description">Ofrecemos una amplia gama de soluciones para tu vehículo.</p>
        </div>
        
        <div class="services-grid">
          <div class="service-card fade-in" *ngFor="let service of services">
            <div class="service-image">
              <img [src]="service.image" [alt]="service.title">
            </div>
            <div class="service-content">
              <h3 class="service-title">{{ service.title }}</h3>
              <p class="service-description">{{ service.description }}</p>
              <a [href]="service.link" class="btn-text">Ver más <i class="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats section-padding">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item fade-in" *ngFor="let stat of stats">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials section-padding">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Lo que dicen nuestros <span class="highlight">clientes</span></h2>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card fade-in" *ngFor="let t of testimonials">
            <div class="testimonial-stars">
              <i class="fas fa-star" *ngFor="let s of [1,2,3,4,5]"></i>
            </div>
            <p class="testimonial-text">"{{ t.text }}"</p>
            <div class="testimonial-author">- {{ t.author }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section-padding">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">¿Necesitas ayuda ahora mismo?</h2>
          <p class="cta-subtitle">Estamos disponibles las 24 horas del día, los 7 días de la semana.</p>
          <a href="tel:+19522564052" class="btn btn-primary btn-lg">
            <i class="fas fa-phone"></i>
            <span>Llamar Ahora +1 952-256-4052</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    .about-img-main img {
      width: 100%;
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-2xl);
    }
    .experience-badge {
      background: var(--primary-blue);
      color: white;
      padding: 2rem;
      border-radius: var(--radius-xl);
      display: inline-block;
      margin-top: -3rem;
      position: relative;
      margin-left: 2rem;
    }
    .experience-number {
      font-size: 3rem;
      font-weight: 800;
      color: var(--secondary-orange);
    }
    .quote {
      font-style: italic;
      border-left: 4px solid var(--secondary-orange);
      padding-left: 1.5rem;
      font-size: 1.25rem;
      margin: 2rem 0;
    }
    .feature-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
      font-weight: 600;
    }
    .feature-item i {
      color: var(--secondary-orange);
    }
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 4rem;
    }
    .service-card {
      background: white;
      border-radius: var(--radius-xl);
      overflow: hidden;
      box-shadow: var(--shadow-lg);
      transition: transform 0.3s;
    }
    .service-card:hover {
      transform: translateY(-10px);
    }
    .service-image img {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }
    .service-content {
      padding: 2rem;
    }
    .service-title {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
    .btn-text {
      color: var(--primary-blue);
      text-decoration: none;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    .stats {
      background: var(--primary-blue);
      color: white;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 3rem;
      text-align: center;
    }
    .stat-number {
      font-size: 3.5rem;
      font-weight: 800;
      color: var(--secondary-orange);
      margin-bottom: 0.5rem;
    }
    .stat-label {
      font-size: 1.25rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }
    .testimonial-card {
      background: white;
      padding: 3rem;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-lg);
      position: relative;
    }
    .testimonial-stars {
      color: var(--secondary-orange);
      margin-bottom: 1.5rem;
    }
    .testimonial-text {
      font-size: 1.1rem;
      font-style: italic;
      color: var(--gray-600);
      margin-bottom: 1.5rem;
    }
    .testimonial-author {
      font-weight: 700;
      color: var(--gray-900);
    }
    .cta {
      background: linear-gradient(rgba(0, 86, 179, 0.9), rgba(0, 86, 179, 0.9)), url('/hero2.jpeg');
      background-size: cover;
      background-position: center;
      color: white;
      text-align: center;
    }
    .cta-title {
      color: white;
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }
    .cta-subtitle {
      font-size: 1.5rem;
      margin-bottom: 3rem;
      opacity: 0.9;
    }
    .text-center { text-align: center; }
    @media (max-width: 991px) {
      .about-content {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements AfterViewInit {
  services = [
    {
      title: 'Servicio de Grúa',
      image: '3.jpg',
      link: '/servicios/servicio-de-grua',
      description: 'Traslado seguro de tu vehículo a cualquier destino con equipos modernos.'
    },
    {
      title: 'Remolque de Autos',
      image: '4.jpg',
      link: '/servicios/remolque-de-autos',
      description: 'Asistencia especializada para todo tipo de vehículos, ligeros y pesados.'
    },
    {
      title: 'Asistencia Vial',
      image: '5.jpg',
      link: '/servicios/servicio-de-carretera',
      description: 'Servicio 24/7 para pinchazos, baterías y falta de combustible.'
    }
  ];

  stats = [
    { number: '10+', label: 'Años' },
    { number: '24/7', label: 'Disponible' },
    { number: '100%', label: 'Confiable' },
    { number: '500+', label: 'Clientes' }
  ];

  testimonials = [
    { author: 'Carlos M.', text: 'El servicio de TWINS TOWING LLC fue excelente. Llegaron rápidamente.' },
    { author: 'Lorena G.', text: 'Gracias a ellos me deshice de un auto chatarra y recibí efectivo.' },
    { author: 'Juan R.', text: 'Tuve una emergencia con la batería y me ayudaron en minutos.' }
  ];

  ngAfterViewInit() {
    this.initAnimations();
  }

  private initAnimations() {
    gsap.utils.toArray('.fade-in').forEach((element: any) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    gsap.from('.reveal-img', {
      scrollTrigger: {
        trigger: '.reveal-img',
        start: 'top 80%',
      },
      scale: 0.8,
      opacity: 0,
      duration: 1.5,
      ease: 'back.out(1.7)'
    });
  }
}
