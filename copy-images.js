// Script to copy images from "material audivisual" to public/products
// Run with: node copy-images.js

const fs = require('fs');
const path = require('path');

const SOURCE_DIR = path.join(__dirname, '..', 'material audivisual');
const DEST_DIR = path.join(__dirname, 'public', 'products');

const IMAGE_MAP = {
  'photo_5086942532649815462_y.jpg': 'anillo-topacio-azul.jpg',
  'photo_5086942532649815463_y.jpg': 'anillo-filigrana-diamante.jpg',
  'photo_5086942532649815464_y.jpg': 'anillo-cintillo-brillantes.jpg',
  'photo_5086942532649815465_y.jpg': 'anillo-corazon-aguamarina.jpg',
  'photo_5086942532649815466_y.jpg': 'anillo-cintillo-rosa.jpg',
  'photo_5086942532649815467_y.jpg': 'anillo-corazon-abierto.jpg',
  'photo_5086942532649815468_y.jpg': 'anillo-onda-triple.jpg',
  'photo_5086942532649815469_y.jpg': 'anillo-cinco-brillantes.jpg',
  'photo_5086942532649815470_y.jpg': 'anillo-princesa-pave.jpg',
  'photo_5086942532649815471_y.jpg': 'anillo-solitario-trenzado.jpg',
  'photo_5086942532649815472_y.jpg': 'anillo-baguette-rosa.jpg',
  'photo_5086942532649815473_y.jpg': 'anillo-solitario-envolvente.jpg',
};

// Ensure destination directory exists
if (!fs.existsSync(DEST_DIR)) {
  fs.mkdirSync(DEST_DIR, { recursive: true });
}

let copied = 0;
for (const [source, dest] of Object.entries(IMAGE_MAP)) {
  const srcPath = path.join(SOURCE_DIR, source);
  const destPath = path.join(DEST_DIR, dest);

  if (!fs.existsSync(srcPath)) {
    console.error(`[ERROR] No encontrado: ${srcPath}`);
    continue;
  }

  fs.copyFileSync(srcPath, destPath);
  console.log(`[OK] ${source} -> products/${dest}`);
  copied++;
}

console.log(`\n✅ ${copied}/${Object.keys(IMAGE_MAP).length} imágenes copiadas exitosamente.`);
