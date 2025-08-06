# Configuración del Sistema de Envío de Correos

## Opciones Disponibles

### 1. EmailJS (Recomendado para proyectos pequeños)

**Ventajas:**
- Fácil de configurar
- No requiere backend
- 200 emails gratuitos por mes
- Dashboard para ver emails recibidos

**Pasos de configuración:**

1. **Registrarse en EmailJS:**
   - Ve a [emailjs.com](https://www.emailjs.com)
   - Crea una cuenta gratuita

2. **Configurar el servicio de email:**
   - En el dashboard, ve a "Email Services"
   - Agrega tu proveedor de email (Gmail, Outlook, etc.)
   - Copia el "Service ID"

3. **Crear una plantilla de email:**
   - Ve a "Email Templates"
   - Crea una nueva plantilla
   - Usa variables como: {{from_name}}, {{from_email}}, {{project_type}}, {{message}}
   - Copia el "Template ID"

4. **Obtener tu User ID:**
   - Ve a "Account" → "API Keys"
   - Copia tu "Public Key"

5. **Actualizar la configuración:**
   - Abre `src/environments/environment.ts`
   - Reemplaza los valores con tus IDs:
   ```typescript
   emailjs: {
     serviceId: 'TU_SERVICE_ID',
     templateId: 'TU_TEMPLATE_ID', 
     userId: 'TU_USER_ID'
   }
   ```

### 2. Formspree (Opción más simple)

**Ventajas:**
- Muy fácil de configurar
- 50 emails gratuitos por mes
- Dashboard web para ver emails
- No requiere configuración de servidor

**Pasos de configuración:**

1. **Registrarse en Formspree:**
   - Ve a [formspree.io](https://formspree.io)
   - Crea una cuenta gratuita

2. **Crear un formulario:**
   - En el dashboard, crea un nuevo formulario
   - Copia el "Form ID" (algo como `xrgjqjqj`)

3. **Actualizar la configuración:**
   - Abre `src/environments/environment.ts`
   - Reemplaza el endpoint:
   ```typescript
   formspree: {
     endpoint: 'https://formspree.io/f/TU_FORM_ID'
   }
   ```

4. **Cambiar el método en el componente:**
   - En `home.component.ts`, cambia la línea:
   ```typescript
   // Cambiar de:
   const result = await this.emailService.sendContactEmail(this.formData);
   
   // A:
   const result = await this.emailService.sendWithFormspree(this.formData);
   ```

## Configuración de Variables de Entorno

### Para Producción

Crea un archivo `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  emailjs: {
    serviceId: 'TU_SERVICE_ID_PROD',
    templateId: 'TU_TEMPLATE_ID_PROD',
    userId: 'TU_USER_ID_PROD'
  },
  formspree: {
    endpoint: 'https://formspree.io/f/TU_FORM_ID_PROD'
  }
};
```

## Pruebas

1. **Ejecutar el proyecto:**
   ```bash
   npm start
   ```

2. **Probar el formulario:**
   - Ve a la sección de contacto
   - Llena el formulario
   - Envía el mensaje
   - Verifica que recibas el email

## Troubleshooting

### Error: "Service ID not found"
- Verifica que el Service ID esté correcto en `environment.ts`
- Asegúrate de que el servicio esté activo en EmailJS

### Error: "Template ID not found"
- Verifica que el Template ID esté correcto
- Asegúrate de que la plantilla esté publicada en EmailJS

### Error: "User ID not found"
- Verifica que el User ID (Public Key) esté correcto
- Asegúrate de que la cuenta esté activa

### Error de CORS con Formspree
- Verifica que el Form ID esté correcto
- Asegúrate de que el formulario esté activo en Formspree

## Costos Estimados

### EmailJS
- **Gratuito:** 200 emails/mes
- **Pago:** $15/mes para 1,000 emails

### Formspree
- **Gratuito:** 50 emails/mes
- **Pago:** $20/mes para 1,000 emails

## Recomendación

Para tu caso, recomiendo **Formspree** porque:
1. Es más fácil de configurar
2. Tiene un dashboard web para ver emails
3. Es suficiente para un sitio web personal
4. No requiere configuración de servidor

Si necesitas más de 50 emails por mes, entonces EmailJS sería mejor opción. 