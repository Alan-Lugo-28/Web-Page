import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private activeSectionSource = new BehaviorSubject<string | null>(null);
  activeSection$ = this.activeSectionSource.asObservable();

  activateSection(section: string) {
    // Siempre activar la nueva sección, sin importar si ya hay una activa
    this.activeSectionSource.next(section);
  }

  clearActiveSection() {
    this.activeSectionSource.next(null);
  }

  scrollToElement(elementId: string) {
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50); // Tiempo más corto para respuesta más rápida
    }
  }

  openWhatsApp() {
    if (typeof window !== 'undefined') {
      const phoneNumber = '525565609256';
      const message = 'Hola Alan! Vi tu página web y me gustaría agendar una asesoría para mi proyecto.';
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  }
} 