import { Component, inject, signal } from '@angular/core';
import { EncabezadoSeccion } from '../../../../shared/components/encabezado-seccion/encabezado-seccion';
import { FichaLlamado } from '../../../../shared/components/ficha-llamado/ficha-llamado';
import { DialogoAdopcion } from '../../components/dialogo-adopcion/dialogo-adopcion';
import { FichaMascota } from '../../components/ficha-mascota/ficha-mascota';
import { FiltrosAdopcion } from '../../components/filtros-adopcion/filtros-adopcion';
import { Mascota } from '../../models/mascota';
import { CatalogoAdopcion } from '../../services/catalogo-adopcion';

/** Paso del proceso de adopción responsable. */
interface PasoAdopcion {
  readonly titulo: string;
  readonly texto: string;
  readonly icono: string;
  readonly nota: string;
}

/** Catálogo de adopción con filtros y proceso de adopción. */
@Component({
  imports: [EncabezadoSeccion, FiltrosAdopcion, FichaMascota, DialogoAdopcion, FichaLlamado],
  providers: [CatalogoAdopcion],
  selector: 'app-adopciones-page',
  styleUrl: './adopciones-page.scss',
  templateUrl: './adopciones-page.html',
})
export class AdopcionesPage {
  protected readonly catalogo = inject(CatalogoAdopcion);
  /** Mascota cuya solicitud está abierta en el diálogo. */
  protected readonly mascotaElegida = signal<Mascota | null>(null);

  protected readonly pasos: readonly PasoAdopcion[] = [
    {
      titulo: 'Solicitud Previa',
      texto:
        'Elige al candidato según su energía y completa el cuestionario de compatibilidad de espacio, rutina y dinámica familiar.',
      icono: 'assignment',
      nota: 'Formulario en línea',
    },
    {
      titulo: 'Entrevista & Filtro',
      texto:
        'Videollamada o visita al domicilio para verificar ventanas seguras (en gatos), bardas adecuadas y acuerdo unánime de los habitantes.',
      icono: 'home',
      nota: 'Verificación de entorno',
    },
    {
      titulo: 'Convivencia Guiada',
      texto:
        'Sesión presencial en Loma Bonita o área neutral para comprobar química con niños u otras mascotas del hogar.',
      icono: 'handshake',
      nota: 'Cita programada',
    },
    {
      titulo: 'Convenio y Entrega',
      texto:
        'Firma del contrato legal de no maltrato ni abandono, entrega de carnet de vacunación y kit de bienvenida con alimento inicial.',
      icono: 'celebration',
      nota: 'Bienvenida oficial',
    },
  ];
}
