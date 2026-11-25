import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let elemento: HTMLElement;

  const menu = () => elemento.querySelector<HTMLElement>('#menu-principal')!;
  const boton = () => elemento.querySelector<HTMLButtonElement>('.encabezado__menu-boton')!;
  const paginas = () => [...menu().querySelectorAll<HTMLElement>('.encabezado__elemento')];
  const pagina = (etiqueta: string) =>
    paginas().find((p) =>
      p.querySelector('.encabezado__etiqueta')?.textContent?.includes(etiqueta),
    )!;
  const submenu = () => menu().querySelector<HTMLElement>('.encabezado__submenu');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      // Cualquier dirección es válida: los enlaces del menú navegan sin cargar páginas.
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
    fixture = TestBed.createComponent(Header);
    elemento = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('enlaza las seis páginas del sitio en orden, cada una con su letrero', () => {
    const textos = paginas().map((p) => [
      p.querySelector('.encabezado__etiqueta')!.firstChild!.textContent!.trim(),
      p.querySelector('.encabezado__descripcion')!.textContent!.trim(),
    ]);
    expect(textos).toEqual([
      ['Inicio', 'Menú general'],
      ['Adopciones', 'Pasos para adoptar y Opciones disponibles'],
      ['Comunidad', 'Mascotas perdidas, eventos y noticias generales'],
      ['Cómo ayudar', 'Donaciones, apoyo o participación voluntaria'],
      ['Nosotros', 'Quiénes somos y nuestros objetivos'],
      ['Contacto', 'Redes sociales y centros de apoyo'],
    ]);
  });

  it('abre el submenú de una página al pasar el ratón y lo cierra al salir', async () => {
    pagina('Comunidad').dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    const opciones = [...submenu()!.querySelectorAll('a')].map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
    ]);
    expect(opciones).toEqual([
      ['Cartelera de eventos', '/comunidad#cartelera'],
      ['Mascotas buscadas', '/comunidad#extraviados'],
      ['Difusión', '/comunidad#historias'],
    ]);

    pagina('Comunidad').dispatchEvent(new MouseEvent('mouseleave'));
    await fixture.whenStable();
    expect(submenu()).toBeNull();
  });

  it('Inicio no tiene submenú', async () => {
    pagina('Inicio').dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(submenu()).toBeNull();
    expect(pagina('Inicio').querySelector('.encabezado__flecha')).toBeNull();
  });

  it('abre el submenú al llegar con el teclado y lo cierra con Escape', async () => {
    const enlace = pagina('Nosotros').querySelector('a')!;
    enlace.focus();
    await fixture.whenStable();
    submenu()!.querySelector('a')!.focus();
    submenu()!
      .querySelector('a')!
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(submenu()).toBeNull();
    expect(document.activeElement).toBe(enlace);
  });

  it('cierra el submenú al elegir una sección', async () => {
    pagina('Contacto').dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    submenu()!.querySelector('a')!.click();
    await fixture.whenStable();
    expect(submenu()).toBeNull();
  });

  it('abre y cierra el menú desplegable con su botón', async () => {
    boton().click();
    await fixture.whenStable();
    expect(menu().classList).toContain('active');
    expect(boton().getAttribute('aria-expanded')).toBe('true');
    expect(boton().getAttribute('aria-label')).toBe('Cerrar menú');

    boton().click();
    await fixture.whenStable();
    expect(menu().classList).not.toContain('active');
  });

  it('cierra el menú con Escape', async () => {
    boton().click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(menu().classList).not.toContain('active');
  });

  it('cierra el menú al elegir una opción', async () => {
    boton().click();
    await fixture.whenStable();
    menu().querySelector<HTMLButtonElement>('.encabezado__opcion-ingresar')!.click();
    await fixture.whenStable();
    expect(menu().classList).not.toContain('active');
  });
});
