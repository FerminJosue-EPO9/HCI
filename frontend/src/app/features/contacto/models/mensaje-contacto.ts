/** Datos del formulario "Envíanos un mensaje". */
export interface MensajeContacto {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

/**
 * Estado del botón de envío:
 * inicial → enviando → enviado (5 s) → listo ("Enviar otro mensaje").
 */
export type EstadoEnvio = 'inicial' | 'enviando' | 'enviado' | 'listo';
