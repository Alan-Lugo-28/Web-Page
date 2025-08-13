import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  imports: [],
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss'
})
export class WhatsappButtonComponent {
  
  openWhatsApp() {
    if (typeof window !== 'undefined') {
      const phoneNumber = '525565609256'; // Cambia esto por tu número real
      const message = 'Hola Alan! Vi tu página web y me gustaría contactarte para un proyecto.';
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  }
} 