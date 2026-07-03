// seleccionar_esquina_basura_auto.jsx
// Versión SIN diálogo para usarse dentro de una Action de Photoshop
// (Insert Menu Item > File > Scripts > seleccionar_esquina_basura_auto).
// Selecciona automáticamente el área de la esquina inferior derecha
// donde aparece la basura, sin preguntar nada al usuario.
//
// EDITA ESTOS 5 VALORES cuando midas tu basura real:
var MARGIN_RIGHT  = 140;  // distancia desde el borde DERECHO, en px
var MARGIN_BOTTOM = 140;  // distancia desde el borde INFERIOR, en px
var BOX_WIDTH       = 190; // ancho del área a seleccionar, en px
var BOX_HEIGHT       = 190; // alto del área a seleccionar, en px
var FEATHER           = 6;   // pluma/feather de la selección, en px
//
// Autor: Alejandro Sánchez, director de arte en Brandépica.

#target photoshop

function main() {
    if (app.documents.length === 0) {
        return; // dentro de una Action/Batch siempre habrá un documento abierto
    }

    var doc = app.activeDocument;
    var docWidth  = doc.width.as("px");
    var docHeight = doc.height.as("px");

    var right  = docWidth  - MARGIN_RIGHT;
    var left   = right - BOX_WIDTH;
    var bottom = docHeight - MARGIN_BOTTOM;
    var top    = bottom - BOX_HEIGHT;

    // Evita que la selección se salga del lienzo
    left   = Math.max(0, left);
    top    = Math.max(0, top);
    right  = Math.min(docWidth, right);
    bottom = Math.min(docHeight, bottom);

    doc.selection.select([
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom]
    ]);

    if (FEATHER > 0) {
        doc.selection.feather(FEATHER);
    }
}

main();
