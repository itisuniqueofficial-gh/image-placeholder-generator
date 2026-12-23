import { SITE } from '../../config/site.js';

export const GUIDES = [
  {
    slug: 'html-image-placeholder',
    title: 'How to Use an Image Placeholder in HTML',
    description: 'Learn how to add image placeholders in HTML using a simple placeholder image URL, with accessible alt text, width/height, and responsive examples.',
    intro: 'HTML image placeholders are useful when designs are not final, content is loading, or you need predictable layout during development.',
    sections: [
      { heading: 'Basic HTML img tag', body: 'Use a normal <img> tag and point the src to a placeholder image URL. Always include width, height, and descriptive alt text to avoid layout shift and improve accessibility.', code: `<img src="${SITE.origin}/800x450?text=Hero+Image" alt="Hero image placeholder" width="800" height="450" loading="lazy">` },
      { heading: 'Responsive images', body: 'For responsive layouts, provide srcset and sizes so browsers can pick an appropriate image. Keep the aspect ratio consistent across candidates.', code: `<img
  src="${SITE.origin}/800x450?text=Responsive"
  srcset="${SITE.origin}/400x225?text=Responsive 400w, ${SITE.origin}/800x450?text=Responsive 800w, ${SITE.origin}/1200x675?text=Responsive 1200w"
  sizes="(max-width: 800px) 100vw, 800px"
  alt="Responsive image placeholder example"
  width="800" height="450" loading="lazy">` },
      { heading: 'When to use placeholders', body: 'Use placeholders for wireframes, CMS templates, component libraries, and local development. Replace them with real production images before publishing final content.' },
    ],
  },
  {
    slug: 'css-image-placeholder',
    title: 'How to Use Image Placeholders in CSS',
    description: 'Use placeholder image URLs in CSS backgrounds for hero sections, cards, and banners while keeping layouts stable and responsive.',
    intro: 'CSS background placeholders are handy for hero banners, cards, and layout scaffolding where the image is decorative or managed by styles.',
    sections: [
      { heading: 'Background image example', body: 'Set the placeholder URL as a background-image and use background-size: cover to fill the container.', code: `.hero {
  background-image: url("${SITE.origin}/1600x900?text=Hero+Banner&bg=1e293b&fg=ffffff");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 420px;
}` },
      { heading: 'Card placeholders', body: 'For cards, match the placeholder aspect ratio to your design. This keeps component spacing consistent before real assets are ready.', code: `.card-image {
  aspect-ratio: 4 / 3;
  background-image: url("${SITE.origin}/800x600?text=Card+Image&bg=e2e8f0&fg=334155");
  background-size: cover;
  border-radius: 12px;
}` },
      { heading: 'Accessibility note', body: 'If the image conveys meaning, prefer an <img> with alt text. Use CSS backgrounds mainly for decorative images.' },
    ],
  },
  {
    slug: 'javascript-image-placeholder',
    title: 'Dynamic Placeholder Images with JavaScript',
    description: 'Generate placeholder image URLs dynamically in JavaScript using URL and URLSearchParams for safe parameter encoding.',
    intro: 'JavaScript is useful when placeholder size or text depends on application state, user input, or layout.',
    sections: [
      { heading: 'Build URLs safely', body: 'Use the URL and URLSearchParams APIs instead of manual string concatenation. This avoids encoding bugs for spaces, Unicode, and special characters.', code: `const url = new URL("${SITE.origin}/api/v1/generate");
url.searchParams.set("w", "800");
url.searchParams.set("h", "450");
url.searchParams.set("text", "Hello World 👋");
url.searchParams.set("bg", "2563eb");
url.searchParams.set("fg", "ffffff");

document.querySelector("img").src = url.toString();` },
      { heading: 'Update on input', body: 'When users change controls, update the image src to the new URL. The API is stateless, so each request reflects the current parameters.', code: `function updatePreview({ width, height, text }) {
  const url = new URL(\`${SITE.origin}/\${width}x\${height}\`);
  if (text) url.searchParams.set("text", text);
  preview.src = url.toString();
}` },
      { heading: 'Performance tip', body: 'Debounce rapid input changes (like typing) to avoid unnecessary requests while keeping the UI responsive.' },
    ],
  },
  {
    slug: 'react-image-placeholder',
    title: 'Using Image Placeholders in React',
    description: 'How to use image placeholder URLs in React components, including dynamic props and accessible image rendering.',
    intro: 'React components can render placeholder images just like any other image URL. Build the URL from props when size or label changes.',
    sections: [
      { heading: 'Simple component', body: 'Pass width, height, and text as props and render a normal img element.', code: `export function Placeholder({ width = 800, height = 450, text = "Placeholder" }) {
  const src = \`${SITE.origin}/\${width}x\${height}?text=\${encodeURIComponent(text)}\`;
  return <img src={src} alt={text} width={width} height={height} loading="lazy" />;
}` },
      { heading: 'Use URLSearchParams for complex options', body: 'For multiple options, URLSearchParams keeps encoding safe and readable.', code: `const params = new URLSearchParams({ text: title, bg: "f8fafc", fg: "0f172a" });
const src = \`${SITE.origin}/1200x630?\${params.toString()}\`;` },
      { heading: 'Layout stability', body: 'Always set width and height (or a fixed aspect ratio) so the component does not cause layout shifts when the image loads.' },
    ],
  },
  {
    slug: 'nextjs-image-placeholder',
    title: 'Using Image Placeholders in Next.js',
    description: 'Use placeholder image URLs in Next.js projects, including next/image remote configuration and metadata images.',
    intro: 'Next.js apps can use placeholder images during development, for CMS fallbacks, or for predictable social preview testing.',
    sections: [
      { heading: 'With next/image', body: 'If you use next/image with a remote placeholder URL, allow the domain in next.config.js remotePatterns.', code: `// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.itisuniqueofficial.com" }
    ]
  }
};` },
      { heading: 'Render the image', body: 'Use the placeholder URL as the src and provide meaningful alt text.', code: `import Image from "next/image";

export default function Example() {
  return (
    <Image
      src="${SITE.origin}/1200x630?text=Next.js+Preview&bg=111827&fg=ffffff"
      alt="Next.js social preview placeholder"
      width={1200}
      height={630}
    />
  );
}` },
      { heading: 'Metadata images', body: 'You can also use a generated placeholder URL for Open Graph testing before final artwork is available.' },
    ],
  },
  {
    slug: 'responsive-image-placeholder',
    title: 'Responsive Image Placeholder Sizes and Techniques',
    description: 'Choose responsive placeholder image sizes and use srcset/sizes for realistic layouts across mobile and desktop screens.',
    intro: 'Responsive placeholders help you test layouts across breakpoints without waiting for final assets.',
    sections: [
      { heading: 'Pick realistic aspect ratios', body: 'Use sizes that match the real component: 16:9 for video/hero, 4:3 for cards, 1:1 for avatars/products, and 1.91:1 for social previews.' },
      { heading: 'Use srcset', body: 'Provide multiple widths so browsers can select the best candidate.', code: `<img
  src="${SITE.origin}/800x450?text=16:9"
  srcset="${SITE.origin}/400x225?text=16:9 400w, ${SITE.origin}/800x450?text=16:9 800w, ${SITE.origin}/1600x900?text=16:9 1600w"
  sizes="(max-width: 900px) 100vw, 900px"
  alt="Responsive 16 by 9 placeholder"
  width="800" height="450">` },
      { heading: 'Avoid layout shift', body: 'Always include width and height attributes or CSS aspect-ratio. This keeps CLS low and makes placeholders behave like real images.' },
    ],
  },
  {
    slug: 'svg-placeholder-images',
    title: 'SVG Placeholder Images: Benefits and Best Practices',
    description: 'Why SVG placeholders are useful for developers: crisp text, small payloads, dynamic generation, and easy URL-based customization.',
    intro: 'SVG placeholders are a practical choice for development because they are sharp at any size and easy to generate dynamically.',
    sections: [
      { heading: 'Benefits', body: 'SVG placeholders scale cleanly, keep text crisp, and are usually small. They are ideal for layout work, mockups, and API-driven image generation.' },
      { heading: 'Dynamic by URL', body: 'Because the image is generated from URL parameters, you can change dimensions, labels, and colors without editing image files.', code: `${SITE.origin}/1200x630?text=SVG+Placeholder&bg=2563eb&fg=ffffff` },
      { heading: 'Best practices', body: 'Keep text short, choose sufficient color contrast, use meaningful alt text in HTML, and cache deterministic URLs. Avoid embedding untrusted scripts or foreign content in SVG.' },
    ],
  },
];
