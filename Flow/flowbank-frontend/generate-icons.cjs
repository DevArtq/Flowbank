#!/usr/bin/env node
/**
 * Gera ícones PNG simples para PWA usando canvas do Node.js
 */
const fs = require('fs');
const path = require('path');

// Usar sharp se disponível, senão criar PNG mínimo
try {
  const sharp = require('sharp');
  
  const iconsDir = path.join(__dirname, 'public', 'icons');
  fs.mkdirSync(iconsDir, { recursive: true });
  
  // SVG simples com logo FlowBank
  const svgIcon = `
    <svg width="SIZE" height="SIZE" viewBox="0 0 SIZE SIZE" xmlns="http://www.w3.org/2000/svg">
      <rect width="SIZE" height="SIZE" fill="#0b5cff"/>
      <circle cx="HALF" cy="HALF" r="RADIUS1" fill="white"/>
      <circle cx="HALF" cy="HALF" r="RADIUS2" fill="#0b5cff"/>
      <text x="HALF" y="TEXTPOS" font-size="FONTSIZE" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial">F</text>
    </svg>
  `;
  
  // Gerar icon-192
  const svg192 = svgIcon.replace(/SIZE/g, '192').replace(/HALF/g, '96').replace(/RADIUS1/g, '70').replace(/RADIUS2/g, '45').replace(/TEXTPOS/g, '105').replace(/FONTSIZE/g, '48');
  sharp(Buffer.from(svg192)).png().toFile(path.join(iconsDir, 'icon-192.png')).then(() => {
    console.log('✓ icon-192.png criado');
  });
  
  // Gerar icon-512
  const svg512 = svgIcon.replace(/SIZE/g, '512').replace(/HALF/g, '256').replace(/RADIUS1/g, '185').replace(/RADIUS2/g, '120').replace(/TEXTPOS/g, '280').replace(/FONTSIZE/g, '128');
  sharp(Buffer.from(svg512)).png().toFile(path.join(iconsDir, 'icon-512.png')).then(() => {
    console.log('✓ icon-512.png criado');
  });
} catch (e) {
  console.error('Sharp não disponível. Use: npm install sharp');
  process.exit(1);
}
