# Viraj Chavan — AI/ML & GenAI Portfolio

Responsive static portfolio built with HTML, CSS, and vanilla JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — dark forest / warm amber visual theme, responsive styles and animations
- `script.js` — mobile navigation, project filters, project detail modals, reveal animations, back-to-top and contact mailto action
- `assets/` — AI/ML and Data Science resume PDFs

## Run locally
Open `index.html` in a browser, or run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy
### GitHub Pages
1. Push the folder contents to a GitHub repository.
2. Open Settings → Pages.
3. Choose Deploy from a branch → `main` → `/ (root)`.

### Netlify
Drag the extracted folder into Netlify's manual deploy area, or connect the GitHub repository.

### Render
Create a Static Site, connect the repository, set publish directory to `.`, and leave the build command empty.

## Verified project links
- Hospital Analysis: GitHub and Streamlit links from the supplied Data Science resume.
- MindWell AI: GitHub and Render links from the supplied Data Science resume.
- Movie Recommender: GitHub and Streamlit links from the supplied Data Science resume.
- ResearchOS: displayed as in development because neither supplied resume contains a public repository or demo URL.

## Notes
- The contact form opens a prefilled email draft in the visitor's email client; it does not send mail from the website.
- No backend, build step, or framework is required.
