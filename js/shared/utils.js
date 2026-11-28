
function limpiarTelefono(valor) {
  return String(valor || '').replace(/\D/g, '');
}

function getHoy() { return new Date().toLocaleDateString('en-CA'); }
function setFechaHoyEnInput(inputId) {
  const input = document.getElementById(inputId);
  if (input && !input.value) input.value = getHoy();
}
function diasRestantes(fechaStr) {
  return Math.ceil((new Date(String(fechaStr).trim()) - new Date(getHoy())) / 86400000);
}
function mesesEntreFechas(fechaInicio, fechaFin) {
  const inicio = String(fechaInicio || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  const fin = String(fechaFin || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!inicio || !fin) return 0;
  let meses = (Number(fin[1]) - Number(inicio[1])) * 12 + (Number(fin[2]) - Number(inicio[2]));
  if (Number(fin[3]) < Number(inicio[3])) meses--;
  return Math.max(0, meses);
}
function fechaHoraActual() {
  return new Date().toLocaleString('es-CO', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}
function formatearFechaLarga(fechaStr) {
  const [y, m, d] = fechaStr.split('-');
  return new Date(+y, +m - 1, +d).toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function normalizarBooleanContactado(valor) {
  if (typeof valor === 'boolean') return valor;
  if (typeof valor === 'number') return valor === 1;
  if (typeof valor === 'string') {
    const v = valor.trim().toLowerCase();
    return v === 'true' || v === '1' || v === 'si' || v === 'sí' || v === 'yes';
  }
  return false;
}

// Generar ID numérico consistente a partir de placa + fecha
function generarIdCliente(placa, fecha) {
  const str = String(placa) + String(fecha);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash) || Date.now();
}
