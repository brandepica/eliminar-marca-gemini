# Quitar marca de agua de Google Gemini (Photoshop)

Elimina automáticamente la marca de Agua, que pone Google Gemini en todas las imágenes que aparece siempre en la esquina inferior derecha, sin importar si son cuadradas o verticales. Selecciona la zona exacta y aplica Generative Fill — sin intervención manual.

## Qué incluye

| Archivo | Para qué sirve |
|---|---|
| `seleccionar_logo_Gemini.jsx` | Selecciona la zona  del icono con los valores ya calibrados. Es el que usa la Action. |
| `Borrar Marca Gemini.atn` | La Action de Photoshop: corre el script + Generative Fill + guarda, sin ninguna ventana. |

## Instalación (en este orden — es importante)

**1. Copia el script a la carpeta de Scripts de Photoshop**

- Mac: `Applications/Adobe Photoshop [versión]/Presets/Scripts`

Pega en esa carpeta ahí `seleccionar_logo_Gemini.jsx` 

**2. Reinicia Photoshop**

Cierra Photoshop, en caso de que lo hayas tenido abierto durante este proceso y vuelve a abrirlo. Sin este paso el script no va a aparecer en el menú, aunque ya esté copiado en la carpeta correcta.

**3. Importa la Action**

`File > Import/Load Actions...` (o doble clic en `Borrar Marca Gemini.atn`) y busca el archivo.

Si haces la Action antes de instalar el script, Photoshop va a marcar error al llegar a ese paso ("no se pudo completar la acción porque el elemento de menú no está disponible"). El orden de arriba evita ese problema.

## Uso

1. Abre la imagen (o una carpeta completa).
2. Panel Actions → selecciona "Borrar Marca Gemini" → Play.
3. Para procesar una carpeta completa: `File > Automate > Batch`, elige el set/Action y la carpeta con las imágenes.

No debería salir ninguna ventana ni pedir clics adicionales.

## Requisitos importantes

- **Cuenta de Adobe con acceso a Generative Fill / Firefly** en el equipo donde se corra. Sin esto, el paso de relleno va a fallar aunque todo lo demás esté bien instalado.
- **Conexión a internet** — Generative Fill depende de la nube, no es un proceso local.
- Los valores de calibración (margen 140px, caja 190×190px) son específicos a la ubicación de la marca de Agua. Si la fuente de las imágenes cambia y la basura aparece en otra posición, hay que recalibrar.


---

Autor: Alejandro Sánchez, director de arte en Brandépica. Julio 2026.
