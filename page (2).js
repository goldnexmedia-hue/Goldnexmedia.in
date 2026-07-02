@import url("https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Manrope:wght@400;500;600;700&display=swap");

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: "Fraunces", serif;
  --font-sans: "Manrope", sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0b0b0c;
  color: #f4efe4;
  font-family: var(--font-sans);
}

@layer components {
  .container-page {
    @apply max-w-6xl mx-auto px-6 md:px-10;
  }

  .eyebrow {
    @apply uppercase text-gold text-xs font-semibold tracking-widest2;
  }

  .btn-gold {
    @apply inline-flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-sm hover:bg-gold-bright transition-colors;
  }

  .btn-outline {
    @apply inline-flex items-center gap-2 border border-line text-cream font-medium px-6 py-3 rounded-sm hover:border-gold hover:text-gold transition-colors;
  }

  .card-line {
    @apply border border-line rounded-sm;
  }
}

/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Visible keyboard focus */
a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid #c6a15b;
  outline-offset: 2px;
}
