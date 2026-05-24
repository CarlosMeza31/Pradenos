/* ═══════════════════════════════════════
   PRADEÑOS — JavaScript
   Archivo: script.js
   ═══════════════════════════════════════ */

/**
 * Resalta el link del nav que corresponde
 * a la sección visible en pantalla.
 *
 * Cómo funciona:
 * - IntersectionObserver "observa" cada sección.
 * - Cuando una sección entra al viewport (isIntersecting),
 *   busca el link del nav con el mismo href (#id)
 *   y le agrega la clase "active".
 * - Al salir, le quita "active".
 */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Busca el link cuyo href coincide con el id de la sección
      const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (!link) return;

      if (entry.isIntersecting) {
        // Quita "active" de todos y se lo da solo al actual
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },
  {
    // threshold: 0.4 significa que la sección debe estar
    // al menos 40% visible para activarse
    threshold: 0.4,
  }
);

sections.forEach((section) => observer.observe(section));
