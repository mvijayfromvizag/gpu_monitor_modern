GPU Monitoring Platform — Deployment Instructions
-------------------------------------------------

1. Folder structure
   gpu_monitor_modern/
     ├─ index.html
     ├─ assets/
     │   ├─ css/style.css
     │   ├─ js/script.js
     │   └─ images/

2. Add image assets
   Place any background or GPU-related textures into:
     assets/images/
   Recommended names: hero-bg.jpg, feature-bg.jpg, pricing-bg.jpg

3. Zip the folder:
   - On Windows: right-click gpu_monitor_modern → Send to → Compressed (zipped) folder
   - On macOS: right-click → Compress "gpu_monitor_modern"

4. Host on GitHub Pages
   - Push this folder to a public repo (for example: gpu-monitor-site)
   - Go to Settings → Pages → Deploy from branch (main) → /(root)
   - Wait 1–2 minutes, then visit:
     https://<yourusername>.github.io/gpu-monitor-site/

5. Customization
   - Edit colors in assets/css/style.css (search :root)
   - Modify animation speed or particle count in assets/js/script.js
   - Replace text in index.html as needed

Enjoy your new GPU Monitoring Portal!
