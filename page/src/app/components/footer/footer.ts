import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer" id="contacto">
      <div class="footer-content">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-about">
              <img src="logo.png" alt="TWINS TOWING LLC" class="footer-logo">
              <p class="footer-description">
                ¡Llámanos Ahora! - ¡Servicio de Grúa 24/7 a tu disposición! 
                No esperes más, estamos listos para ayudarte.
              </p>
              <div class="footer-social">
                <a href="https://www.facebook.com/profile.php?id=61555395073129" target="_blank" class="social-link"><i class="fab fa-facebook-f"></i></a>
                <a href="https://www.instagram.com/twins_towing_?" target="_blank" class="social-link"><i class="fab fa-instagram"></i></a>
                <a href="https://www.tiktok.com/@twinstowing" target="_blank" class="social-link"><i class="fab fa-tiktok"></i></a>
              </div>
            </div>
            
            <div class="footer-services">
              <h3 class="footer-title">Servicios</h3>
              <ul class="footer-links">
                <li><a routerLink="/servicios/servicio-de-grua">Servicio de Grúa</a></li>
                <li><a routerLink="/servicios/remolque-de-autos">Remolque de Autos</a></li>
                <li><a routerLink="/servicios/servicio-de-carretera">Servicio de Carretera</a></li>
                <li><a routerLink="/servicios/autos-chatarra">Autos Chatarras</a></li>
              </ul>
            </div>
            
            <div class="footer-contact">
              <h3 class="footer-title">Contacto</h3>
              <div class="contact-info">
                <div class="contact-item">
                  <i class="fas fa-phone"></i>
                  <span>+1 952-256-4052</span>
                </div>
                <div class="contact-item">
                  <i class="fas fa-envelope"></i>
                  <span>Twinstowing2023@gmail.com</span>
                </div>
                <div class="contact-item">
                  <i class="fas fa-map-marker-alt"></i>
                  <span>Eagan, Minnesota</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; 2025 TWINS TOWING LLC. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--gray-900);
      color: white;
      padding-top: 5rem;
    }
    .footer-content {
      padding-bottom: 5rem;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 4rem;
    }
    .footer-logo {
      height: 80px;
      margin-bottom: 2rem;
    }
    .footer-description {
      color: var(--gray-400);
      margin-bottom: 2rem;
      max-width: 400px;
    }
    .footer-social {
      display: flex;
      gap: 1rem;
    }
    .social-link {
      width: 40px;
      height: 40px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      transition: all 0.3s;
    }
    .social-link:hover {
      background: var(--secondary-orange);
      transform: translateY(-3px);
    }
    .footer-title {
      font-size: 1.5rem;
      margin-bottom: 2rem;
      position: relative;
      padding-bottom: 1rem;
    }
    .footer-title::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 2px;
      background: var(--secondary-orange);
    }
    .footer-links {
      list-style: none;
    }
    .footer-links li {
      margin-bottom: 1rem;
    }
    .footer-links a {
      color: var(--gray-400);
      text-decoration: none;
      transition: color 0.3s;
      cursor: pointer;
    }
    .footer-links a:hover {
      color: var(--secondary-orange);
    }
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .contact-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      color: var(--gray-400);
    }
    .contact-item i {
      color: var(--secondary-orange);
    }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.05);
      padding: 2rem 0;
      text-align: center;
      color: var(--gray-500);
      font-size: 0.875rem;
    }
    @media (max-width: 991px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }
  `]
})
export class FooterComponent { }
