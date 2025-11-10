// Animación fade-in para las secciones .card al hacer scroll
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.card');
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.92;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < trigger) {
        card.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
// Navegación móvil: toggle del menú
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');

  toggle && toggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if (nav) nav.style.display = expanded ? 'none' : 'flex';
  });

  // Año en el pie
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Formulario: envío vía mailto (abre cliente de correo con contenido prellenado)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        alert('Por favor completa todos los campos.');
        return;
      }

      // Construir cuerpo del correo
      const to = 'navil.tec.info@gmail.com';
      const subject = encodeURIComponent('Contacto desde portafolio — ' + name);
      const bodyLines = [
        'Nombre: ' + name,
        'Email: ' + email,
        '',
        'Mensaje:',
        message
      ];
      const body = encodeURIComponent(bodyLines.join('\n'));

      // Abrir cliente de correo del usuario con mailto
      const mailto = `mailto:${to}?subject=${subject}&body=${body}`;
      window.location.href = mailto;

      // Mostrar confirmación en la UI
      const confirmation = document.getElementById('form-confirmation');
      if (confirmation) {
        confirmation.removeAttribute('hidden');
        // force reflow to allow transition
        void confirmation.offsetWidth;
        confirmation.classList.add('visible');
        // ocultar después de 6 segundos
        setTimeout(() => {
          confirmation.classList.remove('visible');
          confirmation.setAttribute('hidden', '');
        }, 6000);
      }

      // Opcional: resetear formulario después de un corto delay
      setTimeout(() => form.reset(), 1000);
    });
  }
});
