import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ComunidadPage } from './comunidad-page';

describe('ComunidadPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'comunidad', component: ComunidadPage }])],
    });
    // jsdom no implementa el desplazamiento suave
    Element.prototype.scrollIntoView = vi.fn();
  });

  const panelVisible = (elemento: HTMLElement) =>
    [...elemento.querySelectorAll<HTMLElement>('[role="tabpanel"]')]
      .filter((panel) => !panel.hidden)
      .map((panel) => panel.id);

  it('abre "Cartelera de Eventos" si la dirección no indica pestaña', async () => {
    const harness = await RouterTestingHarness.create('/comunidad');
    expect(panelVisible(harness.routeNativeElement!)).toEqual(['panel-cartelera']);
  });

  it('abre la pestaña indicada en la dirección (#extraviados)', async () => {
    const harness = await RouterTestingHarness.create('/comunidad#extraviados');
    const pagina = harness.routeNativeElement!;
    expect(panelVisible(pagina)).toEqual(['panel-extraviados']);
    expect(pagina.querySelector('#pestana-extraviados')?.getAttribute('aria-selected')).toBe(
      'true',
    );
  });

  it('cambia de panel al hacer clic en una pestaña', async () => {
    const harness = await RouterTestingHarness.create('/comunidad');
    const pagina = harness.routeNativeElement!;
    pagina.querySelector<HTMLButtonElement>('#pestana-historias')!.click();
    await harness.fixture.whenStable();
    expect(panelVisible(pagina)).toEqual(['panel-historias']);
  });
});
