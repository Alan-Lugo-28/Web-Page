import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  private scrollThreshold = 100; // Píxeles para activar el modo compacto

  constructor(private navigationService: NavigationService) {}

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    if (typeof window !== 'undefined') {
      this.isScrolled = window.scrollY > this.scrollThreshold;
    }
  }

  ngOnInit() {
    // Inicializar el estado del scroll solo en el navegador
    if (typeof window !== 'undefined') {
      this.isScrolled = window.scrollY > this.scrollThreshold;
    }
  }

  ngOnDestroy() {
    // Cleanup si es necesario
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  navigateToSection(section: string) {
    this.closeMenu();
    
    // Si es una sección dinámica, activarla primero
    if (section === 'tecnico') {
      this.navigationService.activateSection('technical');
    } else if (section === 'empresarial') {
      this.navigationService.activateSection('business');
    }
    
    // Scroll suave a la sección inmediatamente
    this.navigationService.scrollToElement(section);
  }
}
