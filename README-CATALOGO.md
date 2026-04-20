# 📦 Guía de Administración del Catálogo — Golden Gallery

## ¿Dónde están los productos?

Todos los productos están en un solo archivo:
```
src/data/catalog.json
```

## ✅ Cómo AGREGAR un producto nuevo

### Paso 1: Preparar la imagen
- Coloca tu imagen en la carpeta `public/products/`
- Nombre sugerido: `mi-producto.jpg` (sin espacios, sin tildes, minúsculas)
- Tamaño recomendado: mínimo 800x1000px (proporción 3:4)

### Paso 2: Agregar al catálogo
Abre `src/data/catalog.json` y copia un bloque existente. Ejemplo:

```json
{
  "id": "gg-col-001",
  "ref": "GG-COL-001",
  "name": "Collar Esmeralda",
  "description": "Hermoso collar con piedra esmeralda natural.",
  "image": "/products/mi-collar.jpg",
  "category": "collares",
  "collection": "Signature",
  "active": true
}
```

> ⚠️ **IMPORTANTE:** No olvides la coma `,` después del bloque anterior.

### Paso 3: Guardar y listo ✅
El producto aparecerá automáticamente en el catálogo.

---

## ❌ Cómo QUITAR un producto

**NO elimines el bloque.** Solo cambia `"active": true` a `"active": false`:

```json
{
  "id": "gg-art-001",
  "ref": "GG-ART-001",
  "name": "Aretes Gota Ojo Turco",
  ...
  "active": false    ← Cambiar aquí
}
```

El producto desaparecerá del catálogo pero se puede reactivar en el futuro.

---

## 🏷️ Convención de Códigos de Referencia

Formato: `GG-[CAT]-[NUM]`

| Prefijo | Categoría |
|---------|-----------|
| `ART` | Aretes |
| `ANL` | Anillos |
| `COL` | Collares |
| `PUL` | Pulseras |

Ejemplo: `GG-COL-003` = Golden Gallery, Collar, número 003.

---

## 📁 Categorías válidas

Usa exactamente uno de estos valores en el campo `"category"`:
- `"aretes"`
- `"anillos"`
- `"collares"`
- `"pulseras"`

---

## 🖼️ Colecciones existentes

Puedes usar cualquier nombre. Las actuales son:
- `"Signature"`
- `"Indus"`
- `"Italy"`
- `"Mexico"`

Para crear una nueva colección, simplemente escribe su nombre en el campo `"collection"`.
