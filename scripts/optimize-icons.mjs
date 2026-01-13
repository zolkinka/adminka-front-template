#!/usr/bin/env node
/**
 * Скрипт для оптимизации SVG иконок - замена жестко заданных цветов на currentColor
 * для возможности перекрашивания монохромных иконок
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ICONS_DIR = path.join(__dirname, '../src/assets/icons');

// Список иконок, которые не нужно обрабатывать (цветные логотипы)
const SKIP_FILES = [
  'Property 1=Google_Favicon_2025 1.svg',
  'Property 1=Yandex_icon 1.svg',
  'Property 1=Apple_logo_black 1.svg',
];

// Цвета, которые нужно заменить на currentColor
const COLOR_TO_REPLACE = '#626262';

function processFile(filePath) {
  const fileName = path.basename(filePath);
  
  if (SKIP_FILES.includes(fileName)) {
    console.log(`⏭️  Пропущен: ${fileName} (цветная иконка)`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;

  // Заменяем stroke="#626262" на stroke="currentColor"
  if (content.includes(`stroke="${COLOR_TO_REPLACE}"`)) {
    content = content.replace(
      new RegExp(`stroke="${COLOR_TO_REPLACE}"`, 'g'),
      'stroke="currentColor"'
    );
    modified = true;
  }

  // Заменяем fill="#626262" на fill="currentColor" (если есть)
  if (content.includes(`fill="${COLOR_TO_REPLACE}"`)) {
    content = content.replace(
      new RegExp(`fill="${COLOR_TO_REPLACE}"`, 'g'),
      'fill="currentColor"'
    );
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✅ Обработан: ${fileName}`);
  } else {
    console.log(`ℹ️  Без изменений: ${fileName}`);
  }
}

function main() {
  console.log('🔧 Начинаю оптимизацию SVG иконок...\n');

  const files = fs.readdirSync(ICONS_DIR);
  const svgFiles = files.filter(f => f.endsWith('.svg'));

  console.log(`Найдено ${svgFiles.length} SVG файлов\n`);

  svgFiles.forEach(file => {
    const filePath = path.join(ICONS_DIR, file);
    processFile(filePath);
  });

  console.log('\n✨ Готово!');
}

main();
