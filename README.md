# Praveen Kumar P - Portfolio Website

Cinematic portfolio with a rotating lens-ring hero, detail drawer, aperture-iris skills section,
certificate catalog (links to LinkedIn) and a contact form that opens WhatsApp.

## Folder
- index.html   page structure
- style.css    all design and layout
- script.js    animations, ring, drawer, iris, data lists
- .vscode/     recommends the Live Server extension

## Run in VS Code
1. Install VS Code: https://code.visualstudio.com
2. File > Open Folder... and choose this folder (praveen-portfolio).
3. When VS Code asks to install the recommended extension "Live Server", click Install.
   (Or open Extensions and search "Live Server" by Ritwick Dey.)
4. Right-click index.html > "Open with Live Server", or click "Go Live" at the bottom right.
The site opens at http://127.0.0.1:5500 and refreshes when you save.

No Live Server? Double-click index.html to open it in your browser. Internet is needed once for Google Fonts.

## Where to edit (script.js)
- The six ring items (projects and skill tracks): the D = [ ... ] list at the top
- Certificates: the C = [ ... ] list near "catalog"
- Certificate link: const L = ... (your LinkedIn certifications page)
- Phone number: const P = [...] (hidden until the visitor clicks "Show phone number"; also used for WhatsApp)
- Page text (stats, contact info): index.html
- Colors: :root at the top of style.css
