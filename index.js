const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Directorios
const inputDir = './imagenes'; // Carpeta original
const compressedDir = './jpg-png'; // Carpeta para las imágenes comprimidas
const webpDir = './webp'; // Carpeta para las imágenes convertidas a WebP

// Crear las carpetas si no existen
[compressedDir, webpDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Función para comprimir imágenes
const compressImages = async () => {
  try {
    const files = fs.readdirSync(inputDir);

    const imageFiles = files.filter(file =>
      ['.jpg', '.jpeg', '.png'].includes(path.extname(file).toLowerCase())
    );

    if (imageFiles.length === 0) {
      console.log('No se encontraron imágenes para comprimir.');
      return;
    }

    for (const file of imageFiles) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(compressedDir, file);

      await sharp(inputPath)
        .jpeg({ quality: 70 }) // Comprimir con calidad 70% para JPG
        .toFile(outputPath);

      console.log(`Comprimido: ${file} -> ${outputPath}`);
    }
  } catch (err) {
    console.error('Error al comprimir las imágenes:', err);
  }
};

// Función para convertir imágenes comprimidas a WebP
const convertToWebP = async () => {
  try {
    const files = fs.readdirSync(compressedDir);

    const imageFiles = files.filter(file =>
      ['.jpg', '.jpeg', '.png'].includes(path.extname(file).toLowerCase())
    );

    if (imageFiles.length === 0) {
      console.log('No se encontraron imágenes para convertir.');
      return;
    }

    for (const file of imageFiles) {
      const inputPath = path.join(compressedDir, file);
      const outputFileName = `${path.basename(file, path.extname(file))}.webp`;
      const outputPath = path.join(webpDir, outputFileName);

      await sharp(inputPath)
        .toFormat('webp', { quality: 80 }) // Convertir a WebP con calidad 80%
        .toFile(outputPath);

      console.log(`Convertido: ${file} -> ${outputFileName}`);
    }
  } catch (err) {
    console.error('Error al convertir las imágenes a WebP:', err);
  }
};

// Ejecutar ambas funciones secuencialmente
const processImages = async () => {
  console.log('Iniciando compresión de imágenes...');
  await compressImages();
  console.log('Compresión completada.');

  console.log('Iniciando conversión a WebP...');
  await convertToWebP();
  console.log('Conversión completada.');
};

processImages();
