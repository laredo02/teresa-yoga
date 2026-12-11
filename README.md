# Web de Yoga Teresa Barbadillo

Web estática (HTML + CSS + JS, sin dependencias ni compilación) con el contenido de
https://yogateresabarbadillo.es/, rediseñada.

```
index.html          página principal (todas las secciones)
privacidad.html     política de privacidad (PLANTILLA: completar NIF y servicio de correo)
assets/css/         estilos
assets/js/main.js   menú, animaciones y formulario de suscripción
assets/img/         foto (webp + jpg), imagen para compartir (og.jpg) y favicon
assets/fonts/       Fraunces y DM Sans, alojadas aquí (no se llama a Google Fonts)
```

## Verla en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Cambios habituales

- **Aviso de arriba** ("Comenzamos el 3 de septiembre"): bloque `<div class="announce">` al
  principio de `index.html`. Se cambia el texto o se borra el bloque.
- **Horarios y tarifas**: secciones `#horarios` y `#tarifas` de `index.html`. Si cambian,
  actualizar también `openingHoursSpecification` en el JSON-LD de la cabecera (lo usa Google).

## Suscripción a novedades

Ahora mismo el botón abre el correo del visitante con un mensaje preparado para
info@yogateresabarbadillo.es (funciona sin configurar nada, pero las altas son a mano).

Para que las altas se guarden solas y Teresa pueda enviar boletines:

1. Crear una cuenta gratuita en **MailerLite** (empresa europea, gratis hasta 1 000 suscriptores)
   o en Brevo. Activar la **doble confirmación** (double opt-in).
2. Crear un formulario incrustado ("embedded form") y copiar su `action`
   (`https://assets.mailerlite.com/jsonp/<cuenta>/forms/<id>/subscribe`).
3. Pegarlo en `NEWSLETTER.action` de `assets/js/main.js`, con `emailField: "fields[email]"`.
4. Poner el nombre del servicio en `privacidad.html`.

## Publicarla

La web actual es un WordPress. Opciones:

- Subir estos archivos al mismo hosting (por FTP o el gestor de archivos del panel),
  sustituyendo a WordPress. Hacer antes una copia de seguridad de WordPress.
- O alojarla gratis en Netlify / Cloudflare Pages / GitHub Pages y apuntar el dominio allí.
  Ojo: si el correo info@ está en el mismo proveedor que el dominio, no tocar los registros MX.
