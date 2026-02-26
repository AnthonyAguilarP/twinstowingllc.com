import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header" [class.scrolled]="isScrolled">
      <div class="header-top">
        <div class="container">
          <div class="header-top-content">
            <div class="contact-info">
              <span class="contact-item-header">
                <i class="fas fa-map-marker-alt"></i> Eagan, Minnesota
              </span>
              <span class="contact-item-header">
                <i class="fas fa-envelope"></i> Twinstowing2023@gmail.com
              </span>
              <span class="contact-item-header">
                <i class="fas fa-phone"></i> +1 952-256-4052
              </span>
            </div>
            <div class="social-links">
              <a href="https://www.facebook.com/profile.php?id=61555395073129" target="_blank" class="social-link">
                <i class="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/twins_towing_?" target="_blank" class="social-link">
                <i class="fab fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@twinstowing" target="_blank" class="social-link">
                <i class="fab fa-tiktok"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div class="header-main">
        <div class="container">
          <div class="header-content">
            <div class="logo">
              <a routerLink="/"><img src="logo.png" alt="TWINS TOWING LLC" class="desktop-logo"></a>
            </div>
            
            <nav class="main-nav">
              <ul>
                <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">Inicio</a></li>
                <li class="has-submenu">
                  <a class="nav-link">Servicios <i class="fas fa-chevron-down"></i></a>
                  <ul class="submenu">
                    <li><a routerLink="/servicios/servicio-de-grua">Servicio de Grúa</a></li>
                    <li><a routerLink="/servicios/remolque-de-autos">Remolque de Autos</a></li>
                    <li><a routerLink="/servicios/servicio-de-carretera">Servicio de Carretera</a></li>
                    <li><a routerLink="/servicios/cambio-de-neumaticos">Cambio de Neumáticos</a></li>
                    <li><a routerLink="/servicios/servicio-de-bateria">Servicios de Baterías</a></li>
                    <li><a routerLink="/servicios/autos-chatarra">Autos Chatarras</a></li>
                    <li><a routerLink="/servicios/dinero-por-autos-chatarra">Dinero por Autos Chatarras</a></li>
                  </ul>
                </li>
                <li><a routerLink="/" fragment="empresa" class="nav-link">Empresa</a></li>
                <li><a routerLink="/" fragment="contacto" class="nav-link">Contacto</a></li>
              </ul>
            </nav>
            
            <div class="header-actions">
              <a href="tel:+19522564052" class="btn btn-accent">
                <span>Estimados Gratis</span>
                <i class="fas fa-arrow-right"></i>
              </a>
              <button class="mobile-menu-toggle" (click)="toggleMobileMenu()">
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="mobile-menu" [class.active]="isMobileMenuOpen">
      <div class="mobile-menu-header">
        <img src="logo.png" alt="TWINS TOWING LLC" class="mobile-logo">
        <button class="mobile-menu-close" (click)="toggleMobileMenu()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <nav class="mobile-nav">
        <ul>
          <li><a href="#inicio" (click)="toggleMobileMenu()">Inicio</a></li>
          <li><a href="#empresa" (click)="toggleMobileMenu()">Empresa</a></li>
          <li><a href="#servicios" (click)="toggleMobileMenu()">Servicios</a></li>
          <li><a href="#" (click)="toggleMobileMenu()">Galería</a></li>
          <li><a href="#contacto" (click)="toggleMobileMenu()">Contacto</a></li>
        </ul>
      </nav>
    </div>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      background: var(--primary-blue);
      z-index: 1000;
      box-shadow: var(--shadow-md);
      transition: all var(--transition-normal);
    }
    .header.scrolled {
      background: rgba(0, 86, 179, 0.95);
      backdrop-filter: blur(10px);
    }
    .header-top {
      background: var(--gray-900);
      padding: 0.75rem 0;
      font-size: 0.875rem;
    }
    .header-top-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .contact-info {
      display: flex;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .contact-item-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--white);
    }
    .social-links {
      display: flex;
      gap: 1rem;
    }
    .social-link {
      color: var(--white);
      font-size: 1.1rem;
      transition: color 0.3s;
    }
    .social-link:hover {
      color: var(--secondary-orange);
    }
    .header-main {
      padding: 1rem 0;
    }
    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo img {
      height: 60px;
    }
    .main-nav ul {
      display: flex;
      list-style: none;
      gap: 2rem;
    }
    .nav-link {
      text-decoration: none;
      color: var(--white);
      font-weight: 500;
      transition: color 0.3s;
      cursor: pointer;
    }
    .nav-link:hover {
      color: var(--secondary-orange);
    }
    
    /* Submenu Styles */
    .has-submenu {
      position: relative;
    }
    .has-submenu .submenu {
      position: absolute;
      top: 100%;
      left: 0;
      background: white;
      min-width: 250px;
      padding: 1rem 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0;
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: all 0.3s ease;
      box-shadow: var(--shadow-xl);
      border-radius: var(--radius-md);
      overflow: hidden;
    }
    .has-submenu:hover .submenu {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .submenu li {
      margin: 0 !important;
    }
    .submenu a {
      display: block;
      padding: 0.75rem 1.5rem;
      color: var(--gray-800);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s ease;
      white-space: nowrap;
    }
    .submenu a:hover {
      background: var(--gray-50);
      color: var(--primary-blue);
      padding-left: 2rem;
    }
    
    .header-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .btn-accent {
      background: var(--secondary-orange);
      color: white;
      padding: 0.8rem 1.5rem;
      border-radius: 50px;
      font-weight: 600;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: transform 0.3s;
    }
    .btn-accent:hover {
      transform: scale(1.05);
    }
    .mobile-menu-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
    }
    .mobile-menu-toggle span {
      width: 25px;
      height: 3px;
      background: white;
      border-radius: 3px;
    }
    .mobile-menu {
      position: fixed;
      top: 0;
      right: -100%;
      width: 300px;
      height: 100vh;
      background: white;
      z-index: 2000;
      transition: right 0.4s ease;
      padding: 2rem;
      box-shadow: -5px 0 15px rgba(0,0,0,0.1);
    }
    .mobile-menu.active {
      right: 0;
    }
    .mobile-menu-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .mobile-logo {
      height: 50px;
    }
    .mobile-menu-close {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
    }
    .mobile-nav ul {
      list-style: none;
    }
    .mobile-nav li {
      margin-bottom: 1.5rem;
    }
    .mobile-nav a {
      text-decoration: none;
      color: var(--gray-900);
      font-size: 1.2rem;
      font-weight: 600;
    }
    @media (max-width: 991px) {
      .main-nav {
        display: none;
      }
      .mobile-menu-toggle {
        display: flex;
      }
    }
  `]
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
