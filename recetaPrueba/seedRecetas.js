#!/usr/bin/env node

/**
 * Script para cargar recetas de prueba en la base de datos
 * Uso: node seedRecetas.js [email_usuario]
 * 
 * Ejemplo:
 * node seedRecetas.js demo@example.com
 */

const path = require('path');
const fs = require('fs');

// Cargar las recetas desde el archivo JSON
const recetasPath = path.join(__dirname, '../../recetaPrueba/recetas.json');
const recetas = JSON.parse(fs.readFileSync(recetasPath, 'utf-8'));

// Obtener el email del usuario desde argumentos
const email = process.argv[2] || 'demo@example.com';

console.log('🥐 SweetCost - Seed de Recetas de Prueba\n');
console.log('📋 Recetas a cargar:');

recetas.forEach((receta, index) => {
  console.log(`   ${index + 1}. ${receta.title}`);
  console.log(`      └─ Costo: $${receta.cost.toFixed(2)} → Precio: $${receta.sellingPrice.toFixed(2)} (Margen: ${receta.marginPercentage}%)`);
});

console.log(`\n📧 Email: ${email}`);
console.log(`✅ Total recetas: ${recetas.length}`);
console.log('\n💾 Exportando recetas...\n');

// Crear un archivo de exportación SQL (opcional para visualización)
let sqlStatements = '';

recetas.forEach(receta => {
  sqlStatements += `-- ${receta.title}\n`;
  sqlStatements += `INSERT INTO recipes (title, ingredients, instructions, user_id) VALUES (\n`;
  sqlStatements += `  '${receta.title.replace(/'/g, "\\'")}',\n`;
  sqlStatements += `  '${receta.ingredients.replace(/'/g, "\\'")}',\n`;
  sqlStatements += `  '${receta.instructions.replace(/'/g, "\\'")}',\n`;
  sqlStatements += `  (SELECT id FROM users WHERE email = '${email}')\n`;
  sqlStatements += `);\n\n`;
});

console.log('✨ Para cargar las recetas en la base de datos:\n');
console.log('Opción 1: Usar la API REST');
console.log('  POST http://localhost:3000/api/recipes');
console.log('  Body: { "title": "...", "ingredients": "...", "instructions": "..." }');

console.log('\nOpción 2: Ejecutar SQL directamente');
const sqlFile = path.join(__dirname, 'seed_recetas.sql');
fs.writeFileSync(sqlFile, sqlStatements);
console.log(`  → Archivo generado: ${sqlFile}`);

console.log('\nOpción 3: Usar el endpoint de seed (si existe)');
console.log('  POST http://localhost:3000/api/seed/recipes');

console.log('\n✅ Recetas listas para importar al sistema.');
