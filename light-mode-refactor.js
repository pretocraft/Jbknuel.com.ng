import fs from 'fs';
import path from 'path';

function replaceClasses(content) {
  content = content.replace(/bg-\[#0B0B0B\]/g, 'bg-zinc-50');
  content = content.replace(/bg-\[#141414\]/g, 'bg-white');
  content = content.replace(/bg-\[#0F0F0F\]/g, 'bg-zinc-100');
  content = content.replace(/bg-\[#070707\]/g, 'bg-zinc-200');
  content = content.replace(/bg-\[#1A1A1A\]/g, 'bg-zinc-100');
  
  // Specific replacements
  content = content.replace(/bg-zinc-950/g, 'bg-white');
  content = content.replace(/bg-zinc-900/g, 'bg-zinc-100');
  content = content.replace(/bg-zinc-800/g, 'bg-zinc-200');
  
  content = content.replace(/border-zinc-800/g, 'border-zinc-200');
  content = content.replace(/border-zinc-900/g, 'border-zinc-300');
  
  // Text colors
  content = content.replace(/text-zinc-400/g, 'text-zinc-600');
  content = content.replace(/text-zinc-300/g, 'text-zinc-700');
  content = content.replace(/text-zinc-500/g, 'text-zinc-500'); // stays same
  
  content = content.replace(/text-white/g, 'text-zinc-900');
  
  // Some gradients might need adjusting
  content = content.replace(/from-zinc-900/g, 'from-zinc-100');
  content = content.replace(/to-zinc-950/g, 'to-white');
  content = content.replace(/from-\[#0b0b0b\]/g, 'from-zinc-50');
  content = content.replace(/to-\[#0b0b0b\]/g, 'to-zinc-50');
  content = content.replace(/via-\[#0B0B0B\]/g, 'via-zinc-50');
  content = content.replace(/from-\[#0B0B0B\]/g, 'from-zinc-50');
  content = content.replace(/to-\[#0B0B0B\]/g, 'to-zinc-50');

  return content;
}

const files = ['src/App.tsx', 'src/components/AdminPanel.tsx', 'src/components/CartDrawer.tsx', 'src/components/QuoteModal.tsx', 'src/components/LoadingScreen.tsx', 'src/components/GalleryLightbox.tsx'];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf-8');
    content = replaceClasses(content);
    fs.writeFileSync(file, content);
  }
});

console.log("Refactoring complete");
