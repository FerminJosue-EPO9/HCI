/** Datos del formulario "Solicitud de Adopción". */
export interface SolicitudAdopcion {
  nombre: string;
  telefono: string;
  colonia: string;
  otrasMascotas: 'no' | 'perros' | 'gatos' | 'ambos';
  motivo: string;
}
