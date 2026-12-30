<div align="center">
🎸 Shopex
Your sound. Your style.
A guitar pedal storefront built with vanilla JavaScript — live search, brand filters,
price sorting and dynamic product rendering. No frameworks. Just the fundamentals, done right.
!HTML5
!CSS3
!JavaScript
!Status
<!-- Add a real screenshot of the storefront here: docs/screenshot.png -->
<!-- !Shopex storefront -->
</div>

# About the project

```
Shopex is a storefront concept for guitarists hunting for their next pedal. Instead of
scrolling through a static page, the user can search, filter by brand and sort by price —
and the catalog reacts instantly.
```

```
I built it to master the core of front-end development before moving to frameworks:
DOM manipulation, array methods, event handling and rendering data into a real interface.
Every product on screen is generated from a JavaScript data source — nothing is hard-coded
into the HTML.
```

### Features

```
🔎 Live search — find pedals by name, brand or model, case-insensitive
🎛️ Brand filters — one click to browse Ibanez, Boss, Nux or Joyo
💸 Sort by lowest price — because tone matters, but budget does too
🧮 Live product counter — always shows how many pedals match your filter
🃏 Dynamic product cards — image, brand, model, price in BRL and stock, rendered from data
🚫 Friendly empty state — a modal lets you know when no pedal matches your search
♿ Accessibility-conscious markup — semantic HTML, ARIA labels and live regions
🔍 SEO-ready head — meta description, Open Graph tags and Schema.org structured data
```

### Tech stack

```
Layer	Technology
Structure	Semantic HTML5
Styling	CSS3 with Flexbox, hover transitions and a dark + orange identity
Logic	Vanilla JavaScript (ES6+): filter, sort, map, template literals, event listeners
Icons	Ionicons
Formatting	Intl.NumberFormat via toLocaleString for BRL currency
How it works
```

```
User types / clicks a filter
        │
        ▼
filtrarProdutos()  →  filters the catalog by name, brand or model
        │
        ├── matches found ──►  mostrarDadosEmTela() renders the cards
        │                      + updates the product counter
        │
        └── no matches ─────►  empty-state modal is displayed

        The catalog lives in a single data array (produtos.js). Rendering, searching, filtering
and sorting are small, single-purpose functions — so adding a new pedal is just adding
one object to the list.
```

## Project structure

```
shopex/
├── index.html        # Semantic markup, SEO meta tags, structured data
├── produtos.js       # Product catalog + search, filter, sort and render logic
├── css/
│   └── style.css     # Layout, product cards, filters and modal
└── docs/
    └── screenshot.png
```

## Run it locally

```
No build step, no dependencies to install:
```

## Roadmap

```
 Shopping cart with quantity control and total calculation
 Product detail view
 Fully responsive layout for mobile
 Filter and sort working together (sort within the current filter)
 More brands and categories (guitars, amps, accessories)
 Rebuild with React once the fundamentals are solid
What I learned
Rendering UI from data instead of writing repetitive HTML by hand
Using filter, sort and template literals to build a real search experience
Handling empty states so the user is never left staring at a blank page
Writing semantic, accessible markup with ARIA attributes from day one
Thinking about SEO and social sharing even in a study project
Author
Rafael Simas — Junior Software Developer based in Brazil (UTC-3), guitarist,
and believer that the best way to learn a framework is to first understand what it replaces.

[

IMG.SHIELDS.IO

GitHub-Rafaelsimas-181717

](https://github.com/Rafaelsimas)
[

IMG.SHIELDS.IO

LinkedIn-Rafael Simas-0A66C2

](https://www.linkedin.com/in/rafael-silva-de-simas)
```

<div align="center">

Built with vanilla JavaScript and a lot of overdrive. 🎸

</div>
