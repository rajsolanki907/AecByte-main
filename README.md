# Lunio - Modern Business Website

A responsive, production-ready React website built with modern web technologies. This project showcases a comprehensive business website featuring contact forms, navigation, and a responsive design.

## 🚀 Features

- **Fully Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Modern UI Components**: Built with Shadcn/UI and Tailwind CSS
- **Production Ready**: Optimized for performance and accessibility
- **Reusable Components**: Modular architecture for easy customization
- **TypeScript Support**: Full type safety throughout the application
- **Custom Hooks**: Responsive utilities and form handling
- **Gradient Backgrounds**: Beautiful gradient designs throughout
- **Interactive Elements**: Hover states, transitions, and micro-interactions

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - High-quality, accessible UI components
- **Lucide React** - Beautiful, customizable icons
- **Vite** - Fast build tool and development server

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1280px
- **Large Desktop**: > 1280px

## Getting started

> **Prerequisites:**
> The following steps require [NodeJS](https://nodejs.org/en/) to be installed on your system, so please
> install it beforehand if you haven't already.

To get started with your project, you'll first need to install the dependencies with:

```
npm install
```

Then, you'll be able to run a development version of the project with:

```
npm run dev
```

After a few seconds, your project should be accessible at the address
[http://localhost:5173/](http://localhost:5173/)


If you are satisfied with the result, you can finally build the project for release with:

```
npm run build
```

## 🏗️ Project Structure

```
src/
├── components/ui/          # Reusable UI components
├── screens/Desktop/        # Main desktop layout
│   └── sections/          # Individual page sections
├── hooks/                 # Custom React hooks
├── utils/                 # Utility functions and constants
└── lib/                   # Library configurations
```

## 🎨 Customization

### Colors
The project uses CSS custom properties for easy theming. Update the colors in `tailwind.css`:

```css
:root {
  --app-primary: rgba(255, 255, 255, 1);
  --app-secondary: rgba(245, 245, 245, 1);
  --coloursecondary: rgba(27, 156, 252, 1);
  /* Add your custom colors */
}
```

### Components
Each section is a separate component that can be easily customized:

- `ContactSection` - Header with logo and search
- `NavigationSection` - Main navigation menu
- `FormSection` - Top utility bar
- `SubscriptionSection` - Contact information sidebar
- `ProductInfoSection` - Main contact form
- `FooterSection` - Footer with links and newsletter

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 📦 Deployment

The project is ready for deployment to any static hosting service:

1. Run `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure your server to serve `index.html` for all routes

## 🙏 Acknowledgments

- Built with [Shadcn/UI](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
