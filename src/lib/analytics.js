// Eventos de Cuby Analytics. El script se carga desde index.html.
// El panel solo muestra 8 eventos, así que esta es la lista completa (ver ANALYTICS.md).
export const EVENTS = {
  addToBag: 'agregar-bolsito',
  orderBox: 'reserva-caja',
  orderProducts: 'reserva-productos',
  belowMin: 'pedido-bajo-minimo',
  noResults: 'busqueda-sin-resultados',
  soldOut: 'vio-agotado',
  orderFailed: 'reserva-fallida',
  instagram: 'clic-instagram',
};

// Si el script aún no carga, espera a que lo haga. Sin script (bloqueado o sin ID) no hace nada.
export function track(name) {
  if (window.cuby) return window.cuby(name);
  document.getElementById('cuby-js')?.addEventListener('load', () => window.cuby?.(name), { once: true });
}
