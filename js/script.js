function abrirPedido() {
  document.getElementById('modal-pedido').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function cerrarPedido() {
  document.getElementById('modal-pedido').style.display = 'none';
  document.body.style.overflow = '';
  document.getElementById('form-pedido').reset();
  document.getElementById('exito-pedido').style.display = 'none';
  document.getElementById('formulario-pedido').style.display = 'block';
  limpiarErrores();
}

function limpiarErrores() {
  document.querySelectorAll('.error-msg').forEach(e => e.classList.remove('visible'));
  document.querySelectorAll('#modal-pedido input, #modal-pedido select').forEach(e => e.classList.remove('input-error'));
}

function marcarError(id, msgId) {
  document.getElementById(id).classList.add('input-error');
  document.getElementById(msgId).classList.add('visible');
}

function enviarPedido() {
  limpiarErrores();
  let valido = true;

  const nombre = document.getElementById('p-nombre').value.trim();
  const telefono = document.getElementById('p-telefono').value.trim();
  const tipo = document.getElementById('p-tipo').value;
  const plato = document.getElementById('p-plato').value;
  const acomp = document.getElementById('p-acomp').value;

  if (nombre.length < 3)              { marcarError('p-nombre', 'err-nombre'); valido = false; }
  if (!/^[0-9\s\+]{7,}$/.test(telefono)) { marcarError('p-telefono', 'err-tel'); valido = false; }
  if (!tipo)                          { marcarError('p-tipo', 'err-tipo'); valido = false; }
  if (!plato)                         { marcarError('p-plato', 'err-plato'); valido = false; }
  if (!acomp)                         { marcarError('p-acomp', 'err-acomp'); valido = false; }

  if (!valido) return;

  const platosMap = { pollo: 'Milanesa de Pollo', cerdo: 'Milanesa de Cerdo', ambos: 'Ambos platos' };
  const acompMap  = { papas: 'Papas a la francesa', frijoles: 'Frijoles', ensalada: 'Ensalada fresca', gaseosa: 'Gaseosa', jugo: 'Jugo natural' };
  const tipoMap   = { en_lugar: 'en el lugar', para_llevar: 'para llevar' };

  document.getElementById('resumen-final').innerHTML =
    `¡Hola <strong>${nombre}</strong>! Tu pedido de <strong>${platosMap[plato]}</strong> con <strong>${acompMap[acomp]}</strong> (${tipoMap[tipo]}) está registrado. ¡Te esperamos!`;

  document.getElementById('formulario-pedido').style.display = 'none';
  document.getElementById('exito-pedido').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modal-pedido').addEventListener('click', function(e) {
    if (e.target === this) cerrarPedido();
  });
});