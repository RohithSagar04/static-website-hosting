# Static Website - React

A modern, responsive static website built with React. This is a clean, professional template that you can customize for your needs.

## Features

- 🚀 Fast and optimized performance
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- ⚡ Built with React 18
- 🔧 Easy to customize

## Getting Started

### Prerequisites

- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd "static website"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The website will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that you can deploy to any static hosting service.

## Project Structure

```
static website/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Features.js
│   │   ├── About.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

- Edit components in `src/components/` to modify sections
- Update styles in component CSS files
- Change colors, fonts, and content to match your brand

## Deployment

You can deploy this static website to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

Just run `npm run build` and upload the `build` folder contents.

## License

MIT License - feel free to use this for your projects!
