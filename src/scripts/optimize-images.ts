import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = 'public/uploads/yonetim';
const files = fs.readdirSync(dir);

async function optimize() {
  console.log('Optimizing board member images...');
  
  for (const file of files) {
    if (file.endsWith('.png')) {
      const inputPath = path.join(dir, file);
      const outputPath = path.join(dir, file.replace('.png', '.webp'));
      
      console.log(`Processing: ${file}`);
      
      await sharp(inputPath)
        .resize(500, 500, { fit: 'cover', position: 'top' })
        .webp({ quality: 80 })
        .toFile(outputPath);
        
      console.log(`Created: ${path.basename(outputPath)}`);
      
      // We'll keep the PNGs for now but update DB to use webp
    }
  }
}

optimize().catch(console.error);
