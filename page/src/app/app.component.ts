import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>

    <!-- Floating Actions -->
    <div class="floating-actions">
      <a href="https://wa.me/19522564052" class="floating-btn whatsapp" target="_blank">
        <i class="fab fa-whatsapp"></i>
      </a>
      <a href="tel:+19522564052" class="floating-btn phone">
        <i class="fas fa-phone"></i>
      </a>
    </div>

    <!-- Scroll to Top -->
    <button class="scroll-to-top" [class.visible]="showScrollTop" (click)="scrollToTop()">
      <i class="fas fa-chevron-up"></i>
    </button>
  `,
  styles: [`
    .floating-actions {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      z-index: 1000;
    }
    .floating-btn {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
      box-shadow: var(--shadow-xl);
      transition: all 0.3s;
      text-decoration: none;
    }
    .whatsapp { background: #25d366; }
    .phone { background: var(--secondary-orange); }
    .floating-btn:hover {
      transform: scale(1.1) translateY(-5px);
    }
    .scroll-to-top {
      position: fixed;
      bottom: 2rem;
      left: 2rem;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--primary-blue);
      color: white;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s;
      z-index: 1000;
    }
    .scroll-to-top.visible {
      opacity: 1;
      visibility: visible;
    }
  `]
})
export class AppComponent {
  showScrollTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showScrollTop = window.pageYOffset > 500;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
