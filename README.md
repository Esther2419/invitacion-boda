# Invitación de Boda Web (con Google Sheets y Prellenado)

Estructura completa, responsiva y lista para personalizar.

## Estructura del proyecto

```text
├── index.html                    # Todas las secciones de la invitación
├── css/
│   └── styles.css                # Estilos elegantes y responsivos
├── js/
│   ├── config.js                 # Datos de la boda (edita aquí nombres, fechas, lugares y URL)
│   ├── countdown.js              # Cuenta regresiva en tiempo real
│   ├── rsvp.js                   # Prellenado por URL y envío a Google Sheets
│   └── main.js                   # Menú, música, copiar CLABE, Google Calendar y animaciones
├── google-apps-script/
│   └── Code.gs                   # Script para conectar con Google Sheets
└── assets/
    └── images/                   # Coloca aquí tus fotos
```

---

## 1. Conectar con Google Sheets (2 minutos)

1. Crea una nueva hoja en **Google Sheets** (por ejemplo: *Invitados Boda*).
2. En el menú superior ve a **Extensiones → Apps Script**.
3. Borra el código que aparece y pega todo el contenido de `google-apps-script/Code.gs`.
4. Haz clic en **Guardar** (ícono de disquete).
5. Haz clic en **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
6. Autoriza los permisos cuando Google te lo pida y copia la **URL de la aplicación web**.
7. Abre `js/config.js` y pega esa URL en `googleSheets.scriptUrl`.

> La primera vez que alguien envíe el formulario, el script creará automáticamente la pestaña **Confirmaciones** con todas las columnas listas.

---

## 2. Enviar invitaciones prellenadas a cada invitado

Puedes generar enlaces personalizados agregando `?invitado=...&pases=...` al final de tu URL. Por ejemplo:

- `https://tudominio.com/?invitado=Familia+García+López&pases=4`
- `https://tudominio.com/?invitado=Carlos+Méndez&pases=2`

Al abrir el enlace:
- Se mostrará un saludo personalizado en la portada.
- El campo **Nombre** y **Número de personas** aparecerán **prellenados** automáticamente en el formulario de confirmación (limitando el máximo al número de pases asignados).

---

## 3. Cómo probarlo en tu computadora

Solo abre `index.html` en tu navegador (doble clic) o usa una extensión como *Live Server*. Mientras no pegues tu URL de Google Apps Script, el formulario funciona en **modo prueba** para que veas cómo responde.
