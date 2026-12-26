# SOCIOMAD — Digital Marketing Website

Freelance digital marketing portfolio & lead-generation website for **SOCIOMAD** (*Socially Smart. Creatively Mad.*), founded by **Vishnu S**.

## Brand Color Palette
- **Obsidian Black**: `#070707` (canvas) / `#0D0D0D`–`#141414` (surfaces)
- **Brand Orange**: `#F06F36` (exact orange sampled from `Assets/7.png`)
- **Warm Cream / Ivory**: `#F5ECE2` (harmonized with `Assets/SOCIOMAD_Card_Pdf.pdf`)

## Quick Start — How to Run the Project

1. **Install dependencies** (only needed once):
   ```bash
   npm install
   ```
2. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open the printed local URL in your browser (typically `http://localhost:5173`).
3. **Build for production**:
   ```bash
   npm run build
   ```
4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

## Easy Customization

### 1. Replace the Founder Portrait (When Your Photo Is Ready)
Overwrite this single file with your real photo (recommended **4:5 portrait** ratio, e.g. `960x1200`):
```
public/images/founder-portrait.jpg
```
No code changes required — it updates automatically in the **About the Founder** section. (If your file is `.png`, either save it as `.jpg` or update `BRAND.founder.portraitPath` in `src/data/sociomad.ts`.)

### 2. Update Copy, Case Studies, Pricing, Testimonials & Links
Everything is centralized inside:
```
src/data/sociomad.ts
```
Swap in your live client case studies, metrics, testimonials, pricing packages, and portfolio images under `public/images/`.

### 3. Logo Assets
Processed transparent dark-canvas logos extracted from `Assets/` live in `public/brand/`:
- `logo-mark.png` — Orange icon mark
- `logo-stacked.png` — Icon mark + `SOCIOMAD`
- `logo-wordmark-dark.png` — `SOCIOMAD` + tagline recolored cleanly for black canvas
- `logo-full-dark.png` — Full lockup for dark backgrounds
- `favicon.png` — Browser tab favicon
