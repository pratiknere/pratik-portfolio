import fs from 'fs';
import path from 'path';

const COMPONENTS_DIR = './src/app'; // adjust if needed

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');

  // Extract HTML
  const templateMatch = content.match(/template:\s*`([\s\S]*?)`/);
  const styleMatch = content.match(/styles:\s*\[\s*`([\s\S]*?)`\s*\]/);

  if (!templateMatch && !styleMatch) return;

  const baseName = path.basename(filePath, '.ts');
  const dirName = path.dirname(filePath);

  if (templateMatch) {
    const htmlPath = path.join(dirName, `${baseName}.html`);
    fs.writeFileSync(htmlPath, templateMatch[1].trim());
    content = content.replace(templateMatch[0], `templateUrl: './${baseName}.html'`);
  }

  if (styleMatch) {
    const scssPath = path.join(dirName, `${baseName}.scss`);
    fs.writeFileSync(scssPath, styleMatch[1].trim());
    content = content.replace(styleMatch[0], `styleUrls: ['./${baseName}.scss']`);
  }

  fs.writeFileSync(filePath, content);
  console.log(`✅ Processed ${filePath}`);
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.component.ts')) {
      processFile(fullPath);
    }
  });
}

walkDir(COMPONENTS_DIR);
