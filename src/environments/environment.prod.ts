export const environment = {
  production: true,
  emailjs: {
    serviceId: process.env['EMAILJS_SERVICE_ID'] || '',
    templateId: process.env['EMAILJS_TEMPLATE_ID'] || '',
    userId: process.env['EMAILJS_USER_ID'] || ''
  },
  formspree: {
    endpoint: process.env['FORMSPREE_ENDPOINT'] || ''
  }
}; 