# whitelisted.club — cómo publicar la página

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página completa (diseño, textos y formularios) |
| `assets/melanie.jpg` | Tu foto, ya optimizada para web |
| `assets/og.png` | La imagen que aparece al compartir el link en X, WhatsApp, LinkedIn, etc. |
| `assets/apple-touch-icon.png` | Ícono cuando alguien guarda la página en su iPhone |
| `favicon.svg` | El ícono de la pestaña del navegador |
| `api/subscribe.js` | Conecta el formulario con Beehiiv (guarda tu clave en secreto) |

## Paso 1 — Beehiiv

1. Crea tu publicación en beehiiv.com con el nombre **The Whitelisted Club**.
2. Copia tu **Publication ID** (empieza con `pub_`). Está en Settings.
3. Crea una **API key** en Settings → API. Guárdala; no la compartas.
   - Revisa que tu plan de Beehiiv incluya acceso a la API. Si no, avísame y cambiamos el formulario por el formulario incrustado de Beehiiv.

## Paso 2 — Subir la página a Vercel (gratis)

1. Crea una cuenta en vercel.com (puedes entrar con GitHub o con tu email).
2. Sube esta carpeta: la forma más fácil es arrastrarla en **Add New → Project → Deploy** o subirla a un repositorio de GitHub e importarlo.
3. En el proyecto, ve a **Settings → Environment Variables** y agrega:
   - `BEEHIIV_API_KEY` = tu API key
   - `BEEHIIV_PUBLICATION_ID` = tu Publication ID
4. Vuelve a publicar (**Deployments → Redeploy**) para que tome las variables.

## Paso 3 — Conectar whitelisted.club

1. En Vercel: **Settings → Domains → Add** y escribe `whitelisted.club`. También agrega `www.whitelisted.club`.
2. Vercel te mostrará los registros DNS que necesita.
3. En Namecheap: **Domain List → Manage → Advanced DNS**, y copia esos registros tal cual.
4. Espera de 10 minutos a unas horas. Vercel activa el candado HTTPS solo.

## Paso 4 — Prueba

1. Abre whitelisted.club en tu celular y en la computadora.
2. Suscríbete con tu propio email desde los dos formularios (arriba y abajo).
3. Confirma que apareces en Beehiiv → Audience → Subscribers.

## Para cambiar textos después

Todo el texto está en `index.html`. Ábrelo con cualquier editor, cambia lo que necesites y vuelve a subirlo a Vercel. O pídemelo y lo hago.
