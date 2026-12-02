// Post-build script to remove crossorigin attributes from index.html
// Required for Telegram WebView compatibility

import fs from 'fs'
import path from 'path'

const indexPath = path.resolve('dist/index.html')

if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, 'utf-8')
  const originalHtml = html

  html = html
    .replace(/crossorigin="anonymous"/g, '')
    .replace(/crossorigin=""/g, '')
    .replace(/\s+crossorigin(?=\s|>)/g, '')

  if (html !== originalHtml) {
    fs.writeFileSync(indexPath, html)
    console.log('✅ Removed crossorigin attributes from index.html')
  } else {
    console.log('ℹ️ No crossorigin attributes found')
  }
} else {
  console.error('❌ dist/index.html not found')
  process.exit(1)
}