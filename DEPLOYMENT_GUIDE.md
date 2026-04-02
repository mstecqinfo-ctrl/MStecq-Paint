# MS Tecq Paint - Complete Deployment Guide
# (MS Tecq Paint - Mukammal Deployment Guide)
# ============================================

## FOLDER STRUCTURE (Files jo aapko milein ge)
```
ms-tecq-paint/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx         ← Main app code
│   └── index.js        ← Entry point
└── package.json        ← Dependencies list
```

---

## METHOD 1: NETLIFY (FASTEST - 5 Minute Main Live!)
### FREE hai, no credit card needed

### Step 1: Node.js Install karein
1. https://nodejs.org per jao
2. "LTS" version download karo (green button)
3. Install karo (sab kuch Next > Next > Finish)
4. Verify: Command Prompt mein type karo: `node --version`

### Step 2: App Build karein
1. Folder ko kisi jagah rako (e.g. C:\ms-tecq-paint)
2. Command Prompt kholo us folder mein
3. Ye commands chalaao:

```
npm install
npm run build
```

Ye `build` naam ka folder banayega — isi ko deploy karenge.

### Step 3: Netlify per Deploy karein
1. https://netlify.com per account banao (Google se sign up karo)
2. Dashboard mein "Add new site" → "Deploy manually"
3. **`build` folder ko drag & drop karo** Netlify ke box mein
4. Done! Aapko ek link milega jaise: `https://amazing-app-123.netlify.app`

### Step 4 (Optional): Custom Domain Lagao
1. GoDaddy/Namecheap se domain khareedo (e.g. mstecqpaint.com)
2. Netlify → Site settings → Domain management → Add domain
3. DNS settings update karo (Netlify guide deta hai)

---

## METHOD 2: VERCEL (Recommended for Developers)

### Step 1: GitHub Account banao
1. https://github.com per account banao

### Step 2: Code Upload karein
1. https://github.com/new - new repository banao
2. "ms-tecq-paint" naam do
3. Apna code upload karo (ya GitHub Desktop use karo)

### Step 3: Vercel Connect karein
1. https://vercel.com per jao
2. "Continue with GitHub" se login karo
3. "Import Project" → apna repo select karo
4. "Deploy" click karo
5. 2 minute mein live! Link milega jaise: `mstecqpaint.vercel.app`

---

## METHOD 3: GITHUB PAGES (Bilkul FREE)

```
npm install
npm run build
npx gh-pages -d build
```

---

## WHATSAPP NUMBER CHANGE KARNA
File `src/App.jsx` kholo, line dhundo:
```
const WHATSAPP_NUMBER = "923406000072";
```
Apna number dalo (92 = Pakistan country code, baki number)

---

## PRICES CHANGE KARNA
`src/App.jsx` mein ye section dhundo:
```javascript
const INITIAL_SERVICES = [
  { id: 'side-mirror', name: 'Side Mirror', price: 1500 },
  { id: 'door',        name: 'Doors',       price: 8500 },
  ...
```
Price numbers change karo aur dobara build karo.

---

## NAYE CARS ADD KARNA
`MAKES_MODELS` object mein apni company add karo:
```javascript
'Prince': ['DFSK Glory 580', 'DFSK 330'],
```

---

## COMMON ERRORS & SOLUTIONS

| Error | Solution |
|-------|----------|
| 'npm' is not recognized | Node.js install karo dobara |
| Module not found | `npm install` chalaao |
| Build fails | `npm install framer-motion lucide-react` |
| White screen | Browser console check karo (F12) |

---

## QUICK COMMANDS REFERENCE
```bash
npm install          # Dependencies install karo
npm start            # Local mein test karo (localhost:3000)
npm run build        # Production build banao
```

---

## SUPPORT
Koi masla ho to Claude se poochho!
