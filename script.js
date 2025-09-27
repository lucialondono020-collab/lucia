document.getElementById('formulario-contacto').addEventListener('submit', function(e) {
  e.preventDefault(); // Evita recargar la página

  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const mensaje = document.getElementById('mensaje').value;

  if (nombre && email && mensaje) {
    document.getElementById('mensaje-confirmacion').textContent = `Gracias por contactarme, ${nombre}. Te responderé pronto.`;
    
    // Limpia el formulario
    this.reset();
  } else {
    document.getElementById('mensaje-confirmacion').textContent = 'Por favor, completa todos los campos.';
  }
});
