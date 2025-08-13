import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../services/navigation.service';
import { EmailService, ContactFormData } from '../../services/email.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  activeMenu: string | null = null;
  expandedService: string | null = null;
  private subscription!: Subscription;

  // Propiedades del formulario
  formData: ContactFormData = {
    name: '',
    email: '',
    projectType: '',
    message: ''
  };

  // Estados del formulario
  isSubmitting = false;
  submitMessage = '';
  showMessage = false;
  isSuccess = false;

  constructor(
    private navigationService: NavigationService,
    private emailService: EmailService
  ) {}

  toggleTechMenu(menu: string) {
    console.log('Toggle menu:', menu);
    
    // Siempre cambiar a la nueva sección, sin importar si ya hay una activa
    this.activeMenu = menu;
    console.log('Active menu:', this.activeMenu);
    
    // Scroll automático a la sección correspondiente
    if (menu === 'technical') {
      this.navigationService.scrollToElement('tecnico');
    } else if (menu === 'business') {
      this.navigationService.scrollToElement('empresarial');
    }
  }

  toggleService(serviceId: string) {
    if (this.expandedService === serviceId) {
      this.expandedService = null;
    } else {
      this.expandedService = serviceId;
    }
  }

  isServiceExpanded(serviceId: string): boolean {
    return this.expandedService === serviceId;
  }

  scrollToContact() {
    this.navigationService.scrollToElement('contacto');
  }

  cerrarYVolver() {
    this.activeMenu = null;
    this.navigationService.scrollToElement('inicio');
  }

  openWhatsApp() {
    this.navigationService.openWhatsApp();
  }

  // Método para enviar el formulario
  async onSubmit() {
    if (this.isSubmitting) return;

    // Captcha temporalmente deshabilitado
    // if (!this.captchaToken) {
    //   this.showMessage = true;
    //   this.isSuccess = false;
    //   this.submitMessage = 'Por favor, resuelve el captcha.';
    //   return;
    // }

    // Validación básica
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.showMessage = true;
      this.isSuccess = false;
      this.submitMessage = 'Por favor, completa todos los campos obligatorios.';
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formData.email)) {
      this.showMessage = true;
      this.isSuccess = false;
      this.submitMessage = 'Por favor, ingresa un email válido.';
      return;
    }

    this.isSubmitting = true;
    this.showMessage = false;

    try {
      // Usar EmailJS (recomendado)
      const result = await this.emailService.sendContactEmail(this.formData);
      
      this.showMessage = true;
      this.isSuccess = result.success;
      this.submitMessage = result.message;

      if (result.success) {
        // Limpiar formulario si fue exitoso
        this.formData = {
          name: '',
          email: '',
          projectType: '',
          message: ''
        };
      }
    } catch (error) {
      this.showMessage = true;
      this.isSuccess = false;
      this.submitMessage = 'Error inesperado. Por favor, intenta nuevamente.';
    } finally {
      this.isSubmitting = false;
    }
  }

  // Método para cerrar el mensaje
  closeMessage() {
    this.showMessage = false;
  }

  ngOnInit() {
    // Suscribirse a cambios en la sección activa
    this.subscription = this.navigationService.activeSection$.subscribe(section => {
      if (section) {
        this.activeMenu = section;
      }
    });
  }

  ngOnDestroy() {
    // Limpiar la suscripción
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  // Método para resolver el captcha
  /**
   * @param token - El token del captcha resuelto
   */
  // captchaToken: string | null = null;

  /**
   * Captcha temporalmente deshabilitado por compatibilidad
   * @param token - El token del captcha resuelto
   */
  // onCaptchaResolved(token: string | null) {
  //   this.captchaToken = token;
  // }
}
