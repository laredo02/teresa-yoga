/* ============================================================
   Yoga Teresa Barbadillo — interacción
   ============================================================ */

/*
 * SUSCRIPCIÓN A NOVEDADES
 * -----------------------
 * Mientras `action` esté vacío, el botón abre el programa de correo con un
 * mensaje a info@ pidiendo el alta (funciona, pero es manual).
 *
 * Para que las altas se guarden solas, crea un formulario en un servicio de
 * listas de correo (ver README.md) y copia aquí su dirección de envío y el
 * nombre de su campo de correo. Ejemplos:
 *
 *   MailerLite:  action: "https://assets.mailerlite.com/jsonp/CUENTA/forms/FORMULARIO/subscribe",
 *                emailField: "fields[email]"
 *   Brevo:       action: "https://XXXX.sibforms.com/serve/YYYY", emailField: "EMAIL"
 *   Buttondown:  action: "https://buttondown.com/api/emails/embed-subscribe/USUARIO",
 *                emailField: "email"
 */
const NEWSLETTER = {
  action: "",
  emailField: "email",
  extraFields: {},              // campos fijos que pida el servicio, si hay alguno
  fallbackEmail: "info@yogateresabarbadillo.es",
};

document.documentElement.classList.add("js");

/* Año del pie */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* Cabecera: sombra al hacer scroll */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Menú móvil */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("menu");
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    toggle.querySelector(".sr-only").textContent = open ? "Cerrar menú" : "Abrir menú";
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* Animación de entrada de las secciones */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

/* Enlace activo del menú según la sección visible */
const links = [...document.querySelectorAll('.nav ul a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* Formulario de suscripción */
const form = document.getElementById("subscribe-form");
if (form) {
  const status = form.querySelector(".form-status");
  const email = form.querySelector('input[name="email"]');
  const consent = form.querySelector('input[name="consent"]');
  const honeypot = form.querySelector('input[name="website"]');
  const button = form.querySelector('button[type="submit"]');

  const say = (msg, isError = false) => {
    status.textContent = msg;
    status.classList.toggle("error", isError);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (honeypot.value) return; // bot

    const value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      say("Escribe un correo válido, por favor.", true);
      email.focus();
      return;
    }
    if (!consent.checked) {
      say("Marca la casilla para aceptar recibir las novedades.", true);
      consent.focus();
      return;
    }

    if (!NEWSLETTER.action) {
      const subject = encodeURIComponent("Quiero recibir las novedades");
      const body = encodeURIComponent(`Hola Teresa:\n\nMe gustaría recibir las novedades de las clases en este correo: ${value}\n\nGracias.`);
      window.location.href = `mailto:${NEWSLETTER.fallbackEmail}?subject=${subject}&body=${body}`;
      say("Se ha abierto tu correo con el mensaje preparado: solo falta enviarlo.");
      return;
    }

    button.disabled = true;
    say("Enviando…");
    try {
      const data = new FormData();
      data.append(NEWSLETTER.emailField, value);
      Object.entries(NEWSLETTER.extraFields).forEach(([k, v]) => data.append(k, v));
      // no-cors: los servicios de listas no siempre permiten leer la respuesta
      // desde otra web; si la petición sale, el alta queda registrada.
      await fetch(NEWSLETTER.action, { method: "POST", body: data, mode: "no-cors" });
      form.reset();
      say("¡Gracias! Revisa tu correo para confirmar la suscripción.");
    } catch {
      say("No se ha podido enviar. Inténtalo de nuevo o escribe a " + NEWSLETTER.fallbackEmail, true);
    } finally {
      button.disabled = false;
    }
  });
}
