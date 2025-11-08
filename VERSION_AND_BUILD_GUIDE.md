# Version Management and System Building Guide

This document demonstrates version management and system building processes for the Campus Events Management Frontend.

---

## 📦 Version Management

### Current Version Information

**Project Version:** `0.1.0` (as defined in `package.json`)

**Version Location:**
- `package.json` - Line 3: `"version": "0.1.0"`

### Version Management Strategy

1. **Semantic Versioning (SemVer)**
   - Format: `MAJOR.MINOR.PATCH` (e.g., `0.1.0`)
   - `MAJOR`: Breaking changes
   - `MINOR`: New features (backward compatible)
   - `PATCH`: Bug fixes (backward compatible)

2. **Version Tracking**
   ```json
   {
     "name": "campus-events-frontend-review1",
     "version": "0.1.0",
     "private": true
   }
   ```

3. **Dependency Version Management**
   - All dependencies are pinned with specific versions or version ranges
   - Production dependencies use `^` for minor updates
   - Dev dependencies are explicitly versioned

### How to Update Version

1. **Manual Update:**
   ```bash
   # Edit package.json and update version field
   "version": "0.1.1"  # for patch update
   "version": "0.2.0"  # for minor update
   "version": "1.0.0"  # for major update
   ```

2. **Using npm version command (if git is initialized):**
   ```bash
   npm version patch   # 0.1.0 → 0.1.1
   npm version minor  # 0.1.0 → 0.2.0
   npm version major  # 0.1.0 → 1.0.0
   ```

### Version History

| Version | Date | Changes |
|---------|------|---------|
| 0.1.0 | Initial | Initial release with core features |

---

## 🔨 System Building

### Build System: Vite

This project uses **Vite** as the build tool for fast development and optimized production builds.

### Build Configuration

**Location:** `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    open: true,
    strictPort: false
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: true,
    coverage: { provider: 'v8', reporter: ['text', 'html'] },
    include: ['src/**/*.{test,spec}.{js,jsx}', 'src/__tests__/**/*.{js,jsx}'],
    globals: true
  }
})
```

### Build Scripts

All build scripts are defined in `package.json`:

#### Development Scripts

```bash
# Start development server
npm run dev
# - Runs Vite dev server
# - Hot Module Replacement (HMR) enabled
# - Opens browser automatically
# - Port: 5173

# Start development server (alias)
npm start
```

#### Production Build Scripts

```bash
# Build for production
npm run build
# - Creates optimized production build
# - Output directory: dist/
# - Minifies code
# - Tree-shaking enabled
# - Code splitting

# Preview production build locally
npm run preview
# - Serves the production build locally
# - Tests production build before deployment
```

#### Testing Scripts

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run integration tests
npm run test:integration

# Run regression tests
npm run test:regression

# Run mutation tests
npm run test:mutation

# Run tests with coverage
npm run test:coverage
```

### Build Process

#### 1. Development Build

**Command:** `npm run dev`

**Process:**
1. Vite starts development server
2. Source files are served directly (no bundling)
3. Hot Module Replacement (HMR) enabled
4. Fast refresh for React components
5. Source maps generated for debugging

**Output:**
- Development server running on `http://localhost:5173`
- No build artifacts created
- Fast startup and updates

#### 2. Production Build

**Command:** `npm run build`

**Process:**
1. **Dependency Resolution**
   - Analyzes all imports
   - Resolves dependencies from `node_modules`

2. **Code Transformation**
   - JSX → JavaScript (via Babel/ESBuild)
   - Modern JavaScript → Compatible JavaScript
   - CSS processing and optimization

3. **Bundling**
   - Combines modules into optimized bundles
   - Code splitting for better performance
   - Tree-shaking (removes unused code)

4. **Optimization**
   - Minification
   - Compression
   - Asset optimization

5. **Output Generation**
   - Creates `dist/` directory
   - Generates HTML, JS, CSS files
   - Creates source maps (optional)

**Output Structure:**
```
dist/
├── index.html          # Main HTML file
├── assets/
│   ├── index-[hash].js    # Main JavaScript bundle
│   ├── index-[hash].css   # Main CSS bundle
│   └── [other assets]      # Images, fonts, etc.
```

### Build Artifacts

#### Development Artifacts
- **Location:** None (served directly from source)
- **Size:** N/A (not bundled)
- **Optimization:** None

#### Production Artifacts
- **Location:** `dist/` directory
- **Size:** Optimized and minified
- **Optimization:** Full (minification, tree-shaking, compression)

### Build Verification

#### 1. Check Build Output

```bash
# Build the project
npm run build

# Check if dist/ directory was created
ls dist/  # or dir dist/ on Windows

# Preview the production build
npm run preview
```

#### 2. Verify Build Size

```bash
# After building, check the size
# On Windows PowerShell:
Get-ChildItem -Path dist -Recurse | Measure-Object -Property Length -Sum

# On Linux/Mac:
du -sh dist/
```

#### 3. Test Production Build

```bash
# Build and preview
npm run build
npm run preview

# Open browser and test all features
# Verify:
# - All pages load correctly
# - JavaScript works
# - CSS styles applied
# - Assets load properly
```

### Deployment Process

#### Step 1: Build for Production

```bash
npm run build
```

#### Step 2: Verify Build

```bash
npm run preview
# Test the application thoroughly
```

#### Step 3: Deploy

**Option A: Static Hosting (Netlify, Vercel, GitHub Pages)**

1. Upload `dist/` folder contents
2. Configure build command: `npm run build`
3. Set publish directory: `dist`

**Option B: Traditional Web Server**

1. Copy contents of `dist/` to web server
2. Configure server to serve `index.html` for all routes
3. Set proper MIME types

**Option C: Docker (if containerized)**

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 80
CMD ["npm", "run", "preview"]
```

### Build Dependencies

#### Production Dependencies
- `react` - UI library
- `react-dom` - React DOM renderer
- `react-router-dom` - Routing
- `date-fns` - Date utilities
- `qrcode.react` - QR code generation

#### Development Dependencies
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin for Vite
- `vitest` - Testing framework
- `@testing-library/react` - React testing utilities
- `@stryker-mutator/core` - Mutation testing

### Environment Configuration

#### Development Environment
- **Mode:** Development
- **Source Maps:** Enabled
- **Minification:** Disabled
- **Hot Reload:** Enabled

#### Production Environment
- **Mode:** Production
- **Source Maps:** Optional (disabled by default)
- **Minification:** Enabled
- **Optimization:** Full

### Build Performance

**Typical Build Times:**
- Development server startup: < 1 second
- Production build: 5-15 seconds (depending on project size)
- Hot Module Replacement: < 100ms

**Optimization Features:**
- Fast refresh (React)
- Lazy loading
- Code splitting
- Tree-shaking
- Asset optimization

---

## 📸 Screenshots to Take

### Version Management Screenshots:
1. **package.json** - Show version field (line 3)
2. **Terminal** - Run `npm version` (if git is initialized) or show manual version update
3. **Version History Table** - Document version changes

### System Building Screenshots:
1. **Build Command** - Terminal showing `npm run build`
2. **Build Output** - Show `dist/` directory structure
3. **Build Size** - Show size of production build
4. **Preview Command** - Terminal showing `npm run preview`
5. **Production Build Running** - Browser showing production build
6. **vite.config.js** - Show build configuration
7. **package.json scripts** - Show all build scripts

---

## 🚀 Quick Reference

### Version Management Commands
```bash
# View current version
cat package.json | grep version

# Update version manually
# Edit package.json → change version field
```

### Build Commands
```bash
# Development
npm run dev          # Start dev server
npm start            # Alias for dev

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm test             # Run all tests
npm run test:coverage # Run with coverage
```

---

## 📝 Notes

- Version is managed in `package.json`
- Build system uses Vite for fast development and optimized production builds
- All build scripts are defined in `package.json` scripts section
- Production builds are output to `dist/` directory
- Always test production build with `npm run preview` before deployment

