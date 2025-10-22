# 📝 Todo List App

A modern, interactive Todo List application built with React, Vite, and Tailwind CSS. Features smooth animations, local storage persistence, and a beautiful user interface.

![Todo List Preview](https://via.placeholder.com/800x400/2563eb/ffffff?text=Todo+List+App)

## ✨ Features

### 🎯 Core Functionality
- ✅ **Add new todos** - Create tasks with a clean input interface
- ✅ **Mark as complete/incomplete** - Click anywhere on a todo item to toggle completion
- ✅ **Delete todos** - Remove tasks with a smooth red fade-out animation
- ✅ **Persistent storage** - All todos are saved to browser's localStorage

### 🎨 User Experience
- 🎭 **Smooth animations** - Beautiful transitions for all interactions
- 🎯 **Visual feedback** - Strikethrough text and icon changes for completed tasks
- 🔴 **Delete animation** - Red background fade-out effect when deleting items
- 📱 **Responsive design** - Works perfectly on all screen sizes
- ⚡ **Fast performance** - Built with Vite for lightning-fast development

### 🛠️ Technical Features
- 💾 **Local Storage** - Automatic data persistence across browser sessions
- 🔄 **Real-time updates** - Instant UI updates with React state management
- 🎨 **Modern UI** - Styled with Tailwind CSS v4
- 🚀 **Fast builds** - Optimized with Vite bundler

## 🛠️ Technologies Used

### Frontend Framework
- **React 19.1.1** - Latest React with concurrent features
- **React DOM 19.1.1** - React rendering library

### Build Tools & Development
- **Vite 7.1.7** - Next-generation frontend tooling
- **@vitejs/plugin-react 5.0.4** - Official React plugin for Vite

### Styling & UI
- **Tailwind CSS 4.1.14** - Utility-first CSS framework
- **@tailwindcss/vite 4.1.14** - Tailwind CSS integration for Vite

### Code Quality
- **ESLint 9.36.0** - JavaScript linting utility
- **@eslint/js 9.36.0** - ESLint configuration
- **eslint-plugin-react-hooks 5.2.0** - React hooks linting rules
- **eslint-plugin-react-refresh 0.4.22** - React Fast Refresh linting

### Type Definitions
- **@types/react 19.1.16** - TypeScript definitions for React
- **@types/react-dom 19.1.9** - TypeScript definitions for React DOM

## 📁 Project Structure

```
todo-list/
├── public/                    # Static assets
│   └── vite.svg              # Vite logo
├── src/                      # Source code
│   ├── assets/               # Images and icons
│   │   ├── delete.png        # Delete icon
│   │   ├── not_tick.png      # Unchecked todo icon
│   │   ├── tick.png          # Checked todo icon
│   │   └── todo_icon.png     # App logo
│   ├── components/           # React components
│   │   ├── Todo.jsx          # Main todo container component
│   │   └── Todoitems.jsx     # Individual todo item component
│   ├── App.jsx               # Root React component
│   ├── index.css             # Global styles with Tailwind
│   └── main.jsx              # React application entry point
├── dist/                     # Production build output
├── node_modules/             # Dependencies
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
├── eslint.config.js          # ESLint configuration
├── package.json              # Project dependencies and scripts
├── package-lock.json         # Lockfile for exact dependency versions
└── README.md                 # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sourov1617/Iot_based_obstacle_detection.git
   cd todo-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - The app will automatically reload when you make changes

## 📖 Usage

### Adding a Todo
1. Type your task in the input field
2. Click the "Add+" button or press Enter
3. Your todo will appear in the list below

### Completing a Todo
1. Click anywhere on the todo item (text or icon)
2. The item will be marked as complete with:
   - ✅ Tick icon appears
   - 📝 Text gets strikethrough
   - 🎨 Text color changes to gray

### Deleting a Todo
1. Click the delete icon (🗑️) on the right side of any todo
2. Watch the smooth red fade-out animation
3. The item will be permanently removed

### Data Persistence
- All todos are automatically saved to your browser's localStorage
- Your todos will persist even after:
  - 🔄 Page refresh
  - 🌐 Browser restart
  - 💻 Computer restart

## 📜 Available Scripts

### Development
```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality checks
```

### Script Details

- **`npm run dev`** - Starts Vite development server with:
  - Hot Module Replacement (HMR)
  - Fast refresh for React components
  - Automatic browser reload on file changes

- **`npm run build`** - Creates optimized production build:
  - Minified JavaScript and CSS
  - Code splitting for better performance
  - Static asset optimization

- **`npm run preview`** - Serves the production build locally for testing

- **`npm run lint`** - Runs ESLint to check code quality and catch potential issues

## 🎨 Styling & Design

### Color Scheme
- **Primary Background**: Stone gray (`bg-stone-800`)
- **Card Background**: Light gray (`bg-gray-200`)
- **Input Background**: Dark gray (`bg-gray-400`)
- **Button**: Orange (`bg-orange-500`)
- **Completed Text**: Gray (`text-gray-500`)
- **Delete Animation**: Red highlight (`bg-red-200`)

### Typography
- **Title**: Large, semibold font (`text-3xl font-semibold`)
- **Todo Text**: Medium font (`text-md`)
- **Button Text**: Medium font (`text-lg font-medium`)

### Animations
- **Hover Effects**: Scale transforms on interactive elements
- **Delete Animation**: 500ms fade-out with red background
- **Transitions**: Smooth 500ms transitions for all state changes

## 🔧 Configuration

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### ESLint Configuration (`eslint.config.js`)
- React hooks rules
- React refresh plugin
- Modern JavaScript linting

### Tailwind CSS Setup (`src/index.css`)
```css
@import "tailwindcss";
```

## 🌟 Key Components

### `Todo.jsx` - Main Container
- Manages todo list state
- Handles localStorage persistence
- Contains add/delete/toggle logic

### `Todoitems.jsx` - Individual Items
- Renders each todo with completion state
- Handles click interactions
- Features delete animation

### `App.jsx` - Root Component
- Main app layout and styling
- Renders the Todo component

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Hosting Platforms
The `dist/` folder contains all files needed for deployment. Compatible with:
- **Vercel**
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

### Example Deployment to Vercel
```bash
npm install -g vercel
vercel --prod
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow React best practices
- Use meaningful component and variable names
- Add comments for complex logic
- Test all features before submitting PR

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing React framework
- **Vite Team** for the blazing fast build tool
- **Tailwind CSS Team** for the utility-first CSS framework
- **Icons** from various free icon libraries

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the documentation
- Review the code comments

---

**Happy Todo-ing! 🎉**
