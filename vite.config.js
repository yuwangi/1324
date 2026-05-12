import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

/**
 * Custom Vite Plugin to resolve PbootCMS/DedeCMS style {include file="..."} tags.
 * It parses the HTML and replaces the tag with the actual content of the included file.
 */
function cmsIncludePlugin() {
  return {
    name: 'cms-include-plugin',
    enforce: 'pre',
    transformIndexHtml(html, ctx) {
      // Helper function to recursively resolve includes
      function resolveIncludes(content) {
        return content.replace(/\{include\s+file="([^"]+)"\}/g, (match, includedFile) => {
          // Normalize backslashes \ to forward slashes / and remove leading slash
          const relativePath = includedFile.replace(/\\/g, '/').replace(/^\//, '');
          
          // Assuming Vite root is project root (process.cwd())
          const absolutePath = path.resolve(process.cwd(), relativePath);

          if (fs.existsSync(absolutePath)) {
            let includedContent = fs.readFileSync(absolutePath, 'utf-8');
            // Recursively resolve nested includes if any
            return resolveIncludes(includedContent);
          } else {
            console.warn(`[cmsIncludePlugin] Included file not found: ${absolutePath}`);
            return `<!-- [include not found: ${includedFile}] -->`;
          }
        });
      }

      return resolveIncludes(html);
    }
  };
}

export default defineConfig({
  plugins: [cmsIncludePlugin()],
  server: {
    host: '0.0.0.0', // Listen on all interfaces so Docker can expose it
    port: 5173,
    strictPort: true,
  }
});
