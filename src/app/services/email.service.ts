import { Injectable } from '@angular/core';
import emailjs from 'emailjs-com';
import { environment } from '../../environments/environment';

export interface ContactFormData {
    name: string;
    email: string;
    projectType: string;
    message: string;
}

@Injectable({
    providedIn: 'root'
})
export class EmailService {

    constructor() {
        // Inicializar EmailJS solo en el navegador
        if (typeof window !== 'undefined') {
            emailjs.init(environment.emailjs.userId);
        }
    }

    async sendContactEmail(formData: ContactFormData): Promise<{ success: boolean; message: string }> {
        // Verificar que estamos en el navegador
        if (typeof window === 'undefined') {
            return {
                success: false,
                message: 'El servicio de email solo está disponible en el navegador.'
            };
        }

        try {
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                project_type: formData.projectType,
                message: formData.message,
                to_name: 'Alan', // Tu nombre
                reply_to: formData.email
            };

            const response = await emailjs.send(
                environment.emailjs.serviceId,
                environment.emailjs.templateId,
                templateParams,
                environment.emailjs.userId
            );

            return {
                success: true,
                message: 'Mensaje enviado exitosamente. Te responderé pronto.'
            };
        } catch (error) {
            console.error('Error sending email:', error);
            return {
                success: false,
                message: 'Error al enviar el mensaje. Por favor, intenta nuevamente o contáctame directamente.'
            };
        }
    }
} 