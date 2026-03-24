/**
 * Utilidades de Analytics para Arpan Sur
 */

export interface Lead {
  id: string;
  producto: string;
  provincia: string;
  localidad: string;
  estado: string;
  fecha: string;
}

export function getStats(leads: Lead[]) {
  const total = leads.length;
  const cerrados = leads.filter(l => l.estado === 'cerrado').length;
  const perdidos = leads.filter(l => l.estado === 'perdido').length;
  const cotizados = leads.filter(l => l.estado === 'cotizado').length;
  
  const conversionRate = total > 0 ? (cerrados / total) * 100 : 0;

  return {
    total,
    cerrados,
    perdidos,
    cotizados,
    conversionRate: conversionRate.toFixed(1)
  };
}

export function getTopProducts(leads: Lead[]) {
  const counts: Record<string, number> = {};
  leads.forEach(l => {
    counts[l.producto] = (counts[l.producto] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

export function getLeadsByProvince(leads: Lead[]) {
  const counts: Record<string, number> = {};
  leads.forEach(l => {
    counts[l.provincia] = (counts[l.provincia] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function getTopLocations(leads: Lead[]) {
  const counts: Record<string, number> = {};
  leads.forEach(l => {
    const key = `${l.localidad}, ${l.provincia}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

export function getLeadsByStatus(leads: Lead[]) {
  const counts: Record<string, number> = {
    nuevo: 0,
    contactado: 0,
    cotizado: 0,
    cerrado: 0,
    perdido: 0
  };
  leads.forEach(l => {
    if (counts.hasOwnProperty(l.estado)) {
      counts[l.estado]++;
    }
  });

  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}
