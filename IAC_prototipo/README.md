# Prototipo web IAC

Sitio web estático creado con HTML5, CSS3, Bootstrap 5 y JavaScript. Puede publicarse en GitHub Pages.

## Abrir el proyecto
1. Descarga y descomprime `IAC_prototipo.zip`.
2. Abre la carpeta `IAC_prototipo` desde Visual Studio Code.
3. Abre `index.html` en el navegador (se recomienda la extensión Live Server).

## Configurar los datos de contacto
Edita `js/script.js` y completa el objeto `IAC_CONTACT`:
- `whatsapp`: número con código de país, solo dígitos.
- `phone`: teléfono en formato internacional, por ejemplo `+529991234567`.
- `email`: correo oficial.
- `mapsUrl`: enlace de Google Maps a la ubicación exacta.
- `facebook`, `instagram`, `otherSocial`: enlaces de perfiles oficiales.

Mientras los datos estén vacíos, los enlaces muestran una alerta indicando que faltan configurar. No se inventaron datos de contacto ni perfiles.

## Agregar fotografías reales
Los recuadros de la página son espacios reservados, no fotografías de proyectos. Puedes colocar tus imágenes en las carpetas `img/` y después sustituir cada bloque `image-placeholder` por una etiqueta `<img>`.

Rutas sugeridas:
- `img/inicio/banner-principal.jpg`
- `img/nosotros/equipo-iac.jpg`
- `img/proyectos/proyecto-01.jpg`, `proyecto-02.jpg`, `proyecto-03.jpg`

Ejemplo:
```html
<img src="img/inicio/banner-principal.jpg" class="img-fluid w-100" alt="Descripción de la fotografía">
```
Para mantener un recorte uniforme, puedes aplicar `object-fit: cover` y definir una altura en CSS.

## Formulario
En este prototipo el formulario valida los campos y prepara un correo mediante `mailto:` cuando el correo oficial está configurado. No guarda datos ni envía información a un servidor. Para un envío real será necesario conectar un backend o un servicio de formularios.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta.
2. En el repositorio, entra a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/root`, y guarda.
5. Espera a que GitHub Pages publique el sitio y abre la URL indicada.
