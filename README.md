# Sir Lewis Hamilton - Premium Landing Page

A high-performance, responsive, cinematic tribute landing page for 7-time Formula 1 World Champion, Sir Lewis Hamilton. This project features scroll-triggered animations, premium typography, and an interactive light/dark mode with dynamic video sequence backgrounds.

## Features

- **Dynamic Canvas Sequence:** The hero background utilizes a 120-frame image sequence rendered on an HTML `<canvas>`, linked to the user's scroll position for a butter-smooth video-scrubbing parallax effect.
- **Theme Toggle:** Smoothly transitions between a deep F1 Dark Mode and a soft, sporty Cream Light Mode.
- **Scroll Animations:** GSAP and ScrollTrigger are used to animate stats counters, lift/reveal quote text, and sequentially scale gallery images into view as you scroll.
- **Smooth Scrolling:** Integrated with Lenis for an inertia-based smooth scrolling experience on both desktop and mobile.
- **Responsive Layout:** CSS Grid and Flexbox are used to adapt complex layouts, such as the masonry-style image gallery and stats grid, perfectly across devices.
- **Aggressive Typography:** Implements **Chakra Petch** (Google Fonts) for punchy, high-speed headlines mimicking modern racing branding.

## Technology Stack

This project is built purely with "vanilla" front-end technologies to maximize performance and demonstrate core competency without the overhead of heavy abstractions or frameworks.

- **HTML5:** Semantic architecture.
- **CSS3:** Custom properties (CSS variables) for theming, Flexbox/Grid layouts, and hardware-accelerated transitions.
- **JavaScript (ES6+):** Pure DOM manipulation, Canvas rendering logic, and theme state management.
- **GSAP:** Industry-standard animation library (`gsap.min.js`, `ScrollTrigger.min.js`).
- **Lenis:** Lightweight smooth scrolling library.

## Getting Started

Because this project is built using pure HTML, CSS, and JS, no build tools or bundlers are required.

### Viewing Local Files
Simply double-click on `index.html` to open it in your default web browser.

### Serving Locally (Recommended)
If you wish to view the project without CORS restrictions (e.g. for loading canvas images locally), run a quick local server.
Using Python 3 (built in on most systems):
```bash
python -m http.server
```
Then navigate to `http://localhost:8000` in your browser.

## Project Structure

```text
/
├── assets/                 # Image assets and video frames
│   ├── my-content/         # Gallery imagery (Helmet, POV, Wide Track)
│   ├── hero-frames/        # 120-frame sequence for Dark Mode canvas
│   └── hero-frames-light/  # 120-frame sequence for Light Mode canvas
├── index.html              # Main webpage and layout structure
├── style.css               # All styling, layout rules, and theme variables
├── script.js               # Application logic, animations, and Canvas renderer
└── README.md               # You are here
```

## Authors
- Developed as an AI-assisted Premium Landing Page experiment.
