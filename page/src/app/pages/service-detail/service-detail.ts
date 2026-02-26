import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="service-hero">
      <div class="hero-bg" [style.background-image]="'url(' + serviceData.heroImage + ')'"></div>
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="hero-content">
          <div class="badge">{{ serviceData.badge }}</div>
          <h1>{{ serviceData.title }}</h1>
          <p>{{ serviceData.shortDesc }}</p>
        </div>
      </div>
    </section>

    <section class="service-content section-padding">
      <div class="container">
        <div class="content-grid">
          <div class="main-info">
            <div class="section-header">
              <span class="section-subtitle">Detalles del Servicio</span>
              <h2 class="section-title">Sobre el <span class="highlight">Servicio</span></h2>
            </div>
            <p>{{ serviceData.fullDesc }}</p>
            
            <div class="service-features">
              <div class="feature" *ngFor="let feature of serviceData.features">
                <i class="fas fa-check-circle"></i>
                <span>{{ feature }}</span>
              </div>
            </div>
          </div>
          
          <div class="sidebar">
            <div class="contact-card">
              <div class="card-icon"><i class="fas fa-headset"></i></div>
              <h3>¿Necesitas este servicio?</h3>
              <p>Nuestro equipo está listo para ayudarte las 24 horas del día.</p>
              <a href="tel:+19522564052" class="btn btn-primary w-full">
                <i class="fas fa-phone"></i> ¡LLAMAR AHORA!
              </a>
              <div class="card-footer">
                <span><i class="fas fa-shield-alt"></i> Servicio 100% Seguro</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Galería específica si existe -->
    <section class="gallery section-padding" *ngIf="serviceData.gallery && serviceData.gallery.length > 0">
      <div class="container">
        <div class="section-header text-center">
            <span class="section-subtitle">Galería</span>
            <h2 class="section-title">Nuestro <span class="highlight">Trabajo</span> en Acción</h2>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item" *ngFor="let img of serviceData.gallery">
            <img [src]="img" alt="Galería de servicio">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .service-hero {
      position: relative;
      height: 60vh;
      display: flex;
      align-items: center;
      color: white;
      overflow: hidden;
      margin-top: calc(-1 * var(--header-height));
    }
    .hero-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      filter: brightness(0.6);
      transform: scale(1.1);
    }
    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0, 86, 179, 0.8), rgba(0, 0, 0, 0.4));
    }
    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
    }
    .badge {
      display: inline-block;
      background: var(--secondary-orange);
      padding: 0.6rem 1.2rem;
      border-radius: 5px;
      font-weight: 700;
      margin-bottom: 1.5rem;
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: var(--shadow-lg);
    }
    h1 {
      font-size: clamp(3rem, 8vw, 5rem);
      margin-bottom: 1.5rem;
      color: white;
      letter-spacing: -1px;
    }
    .hero-content p {
      font-size: 1.25rem;
      opacity: 0.9;
      max-width: 600px;
    }
    .content-grid {
      display: grid;
      grid-template-columns: 1.8fr 1fr;
      gap: 4rem;
      align-items: start;
    }
    .main-info p {
      font-size: 1.15rem;
      color: var(--gray-600);
      line-height: 1.8;
      margin-bottom: 2.5rem;
    }
    .service-features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }
    .feature {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-weight: 600;
      color: var(--gray-800);
      background: white;
      padding: 1rem;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-sm);
    }
    .feature i {
      color: var(--secondary-orange);
      font-size: 1.2rem;
    }
    .sidebar {
      position: sticky;
      top: calc(var(--header-height) + 2rem);
    }
    .contact-card {
      background: var(--gray-900);
      color: white;
      padding: 3rem 2rem;
      border-radius: var(--radius-2xl);
      text-align: center;
      box-shadow: var(--shadow-2xl);
      border: 1px solid rgba(255,255,255,0.1);
    }
    .card-icon {
        width: 60px;
        height: 60px;
        background: var(--secondary-orange);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.5rem;
        font-size: 1.5rem;
    }
    .contact-card h3 {
      color: white;
      margin-bottom: 1rem;
      font-size: 1.75rem;
    }
    .contact-card p {
        color: var(--gray-400);
        margin-bottom: 2rem;
    }
    .w-full { width: 100%; justify-content: center; }
    .card-footer {
        margin-top: 2rem;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(255,255,255,0.1);
        font-size: 0.875rem;
        color: var(--gray-400);
    }
    .card-footer i { color: var(--accent-teal); margin-right: 0.5rem; }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      margin-top: 3rem;
    }
    .gallery-item {
        position: relative;
        border-radius: var(--radius-xl);
        overflow: hidden;
        cursor: pointer;
    }
    .gallery-item img {
      width: 100%;
      height: 300px;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .gallery-overlay {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 86, 179, 0.7);
        display: flex; align-items: center; justify-content: center;
        opacity: 0; transition: opacity 0.3s ease;
        color: white; font-size: 2rem;
    }
    .gallery-item:hover img { transform: scale(1.1); }
    .gallery-item:hover .gallery-overlay { opacity: 1; }

    @media (max-width: 991px) {
      .content-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
      .service-hero { height: 50vh; }
      h1 { font-size: 3rem; }
    }
  `]
})
export class ServiceDetailComponent implements OnInit {
  serviceId: string = '';
  serviceData: any = {};

  allServices: any = {
    'servicio-de-grua': {
      title: 'Servicio de Grúa',
      badge: 'Disponible 24/7',
      heroImage: '3.jpg',
      shortDesc: 'Remolque rápido y seguro para cualquier situación de emergencia.',
      fullDesc: 'Nuestro servicio de grúa en Eagan, Minnesota, está diseñado para sacarte de apuros en cualquier momento. Contamos con grúas de cama plana de última generación para garantizar que su vehículo no sufra el menor daño durante el transporte. Ya sea un accidente, una falla mecánica o un traslado programado, estamos listos para responder.',
      features: ['Respuesta en menos de 30 min', 'Operadores certificados', 'Equipos modernos', 'Precios competitivos', 'Seguro de carga completo'],
      gallery: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg']
    },
    'remolque-de-autos': {
      title: 'Remolque de Autos',
      badge: 'Especialistas',
      heroImage: '4.jpg',
      shortDesc: 'Traslado profesional de vehículos livianos y pesados.',
      fullDesc: 'Ofrecemos soluciones integrales de remolque para todo tipo de vehículos. Desde sedanes familiares hasta camionetas comerciales, nuestro equipo tiene la experiencia necesaria para manejar cada situación con profesionalismo y cuidado.',
      features: ['Manejo cuidadoso', 'Maquinaria pesada', 'Seguro de carga', 'Toda el área de Eagan', 'Disponible feriados'],
      gallery: ['7.jpg', '8.jpg', '9.jpg', '10.jpg']
    },
    'servicio-de-carretera': {
      title: 'Servicio de Carretera',
      badge: 'Asistencia Vial',
      heroImage: '5.jpg',
      shortDesc: 'Ayuda inmediata para pinchazos, baterías y más.',
      fullDesc: '¿Problemas en medio de la carretera? No te preocupes. Nuestro servicio de asistencia vial cubre desde el paso de corriente hasta el suministro de combustible. Llegamos rápidamente a tu ubicación para que puedas retomar tu camino lo antes posible.',
      features: ['Paso de corriente', 'Cambio de llanta', 'Suministro de gasolina', 'Apertura de puertas', 'Diagnóstico básico'],
      gallery: ['11.jpg', '12.jpg', '14.jpg', '15.jpg']
    },
    'cambio-de-neumaticos': {
      title: 'Cambio de Neumáticos',
      badge: 'Rápido y Seguro',
      heroImage: '6.jpg',
      shortDesc: 'Servicio a domicilio y en carretera para llantas pinchadas.',
      fullDesc: 'Si tienes un neumático desinflado, no arriesgues tu seguridad intentando cambiarlo en lugares peligrosos. Nosotros vamos hasta donde estés con las herramientas adecuadas para hacer un cambio rápido y seguro.',
      features: ['Equipo profesional', 'Todas las marcas', 'Revisión de presión', 'Servicio 24 horas'],
      gallery: ['16.jpg', '17.jpg', '18.jpg']
    },
    'servicio-de-bateria': {
      title: 'Servicios de Baterías',
      badge: 'Energía Inmediata',
      heroImage: '7.jpg',
      shortDesc: 'Paso de corriente y reemplazo de baterías a domicilio.',
      fullDesc: '¿Tu auto no enciende? Ofrecemos servicio de jump-start (paso de corriente) o si tu batería ya no funciona, podemos ayudarte a conseguir una nueva y realizar el cambio en el lugar.',
      features: ['Jump-start seguro', 'Prueba de alternador', 'Limpieza de terminales', 'Servicio a domicilio'],
      gallery: ['19.jpg', '20.jpg']
    },
    'autos-chatarra': {
      title: 'Autos Chatarras',
      badge: 'Compramos tu Auto',
      heroImage: '8.jpg',
      shortDesc: 'Retiramos autos viejos o dañados sin costo.',
      fullDesc: 'Deshazte de ese auto que solo ocupa espacio. Nosotros vamos por él, sin importar su condición mecánica. Ofrecemos el servicio de retiro de chatarra más eficiente de la zona.',
      features: ['Remolque gratis', 'Todo tipo de autos', 'Trámite rápido', 'Sin complicaciones'],
      gallery: ['21.jpg', '22.jpg']
    },
    'dinero-por-autos-chatarra': {
      title: 'Dinero por tu Chatarra',
      badge: '¡Efectivo Hoy!',
      heroImage: '9.jpg',
      shortDesc: 'Recibe el mejor precio por tu vehículo dañado.',
      fullDesc: '¿Tienes un auto que no sirve? ¡Vale dinero! Compramos vehículos para chatarra y te pagamos el mejor precio del mercado en efectivo al momento del retiro.',
      features: ['Pago en efectivo', 'Mejor oferta', 'Retiro el mismo día', 'Honestidad total'],
      gallery: ['23.jpg', '21.jpg', '22.jpg']
    }
  };

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.serviceId = params['id'];
      this.serviceData = this.allServices[this.serviceId] || this.allServices['servicio-de-grua'];
      window.scrollTo(0, 0);
    });
  }
}
