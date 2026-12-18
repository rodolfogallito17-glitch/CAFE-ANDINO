// Comportamiento adicional del sitio Café Andino.
// Bootstrap 5.0 activa el menú colapsable y el carrusel mediante su bundle.
document.addEventListener('DOMContentLoaded', function () {
  const menu = document.getElementById('menuCafe');
  if (menu && window.bootstrap) {
    menu.querySelectorAll('a.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 992) {
          const collapse = bootstrap.Collapse.getInstance(menu);
          if (collapse) collapse.hide();
        }
      });
    });
  }
});


// Formulario de contacto: prepara un correo con los datos ingresados.
// El sitio no envía datos a un servidor; el usuario confirma el envío desde su correo.
document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const params = new URLSearchParams(window.location.search);
  const motivo = document.getElementById('motivo');
  const mensaje = document.getElementById('mensaje');
  const status = document.getElementById('formStatus');
  const requestedReason = params.get('motivo');
  const product = params.get('producto');

  if (requestedReason === 'cotizacion') {
    motivo.value = 'Cotización de productos';
    if (product) mensaje.value = 'Hola, quisiera recibir información y una cotización sobre: ' + product + '.';
  } else if (requestedReason === 'muestras') {
    motivo.value = 'Solicitud de muestras';
    mensaje.value = 'Hola, quisiera recibir información sobre las muestras de Café Andino.';
  } else if (requestedReason === 'visita') {
    motivo.value = 'Agendar una visita';
    mensaje.value = 'Hola, quisiera coordinar una visita. ¿Podrían indicarme la disponibilidad?';
  }

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();
    contactForm.classList.add('was-validated');

    if (!contactForm.checkValidity()) {
      status.textContent = 'Revisa los campos obligatorios antes de continuar.';
      return;
    }

    const data = new FormData(contactForm);
    const subject = 'Mensaje desde la web de Café Andino: ' + data.get('motivo');
    const body = [
      'Nombre: ' + data.get('nombre'),
      'Correo: ' + data.get('correo'),
      'Teléfono: ' + (data.get('telefono') || 'No indicado'),
      'Motivo: ' + data.get('motivo'),
      '',
      'Mensaje:',
      data.get('mensaje')
    ].join('\n');

    status.textContent = 'Se abrirá tu aplicación de correo con el mensaje preparado. Recuerda presionar “Enviar”.';
    window.location.href = 'mailto:hola@cafeandino.pe?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
});
