# Awadh Al-yzidi - Portfolio

A modern, responsive portfolio website showcasing my skills as a Software Developer & AI Enthusiast.

## 🚀 Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive Layout**: Optimized for all devices and screen sizes
- **Interactive Components**: Smooth scrolling and hover effects
- **Professional Sections**: Hero, About, Experience, Projects, Skills, and Education
- **Performance Optimized**: Built with Next.js and optimized for speed

## 🛠️ Tech Stack

- **Frontend**: React 18, Next.js 14
- **Styling**: Tailwind CSS
- **UI Components**: Custom component library with Radix UI primitives
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## 📁 Project Structure

```
My Portfolio/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.js          # Root layout component
│   └── page.js            # Main page component
├── Componets/             # Portfolio components
│   ├── hero.js            # Hero section with introduction
│   ├── about.js           # About me section
│   ├── experince.js       # Work experience section
│   ├── projects.js        # Featured projects section
│   ├── skills.js          # Technical skills section
│   └── Education.js       # Education and academic background
├── components/ui/          # Reusable UI components
│   ├── button.js          # Button component
│   ├── badge.js           # Badge component
│   └── card.js            # Card component
├── lib/                    # Utility functions
│   └── utils.js           # Common utility functions
├── View/                   # Main view components
│   └── Portfolio.js       # Portfolio layout wrapper
└── Entities/               # Data files
    └── Education.json      # Education data schema
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `Componets/hero.js` - Personal details, contact info
- `Componets/about.js` - About me content
- `Componets/experince.js` - Work experience
- `Componets/projects.js` - Project portfolio
- `Componets/skills.js` - Technical skills
- `Componets/Education.js` - Educational background

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `app/globals.css` for custom CSS classes
- Adjust component-specific styles in each component file

### Colors and Theme
The portfolio uses a blue-indigo gradient theme. You can customize this in:
- `tailwind.config.js` - Tailwind color extensions
- `app/globals.css` - CSS custom properties

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify
3. Configure build settings if needed

### Static Hosting
1. Build: `npm run build`
2. Upload the `out` folder to your hosting provider

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Structure

- **Components**: Each section is a separate React component
- **UI Library**: Reusable components in `components/ui/`
- **Styling**: Tailwind CSS with custom utility classes
- **Responsiveness**: Mobile-first design approach

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
