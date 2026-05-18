# Clubhouse Apothecary

Premium grooming essentials for the modern rugby gentleman.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Bundler:** [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com/)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Deployment

This project is designed to be deployed on Cloudflare Pages.

### Option 1: Git Integration (Recommended)
1. Push your code to a GitHub or GitLab repository.
2. In the Cloudflare Dashboard, go to **Pages** > **Create a project** > **Connect to Git**.
3. Select your repository and use the following build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

### Option 2: Wrangler CLI
1. Install Wrangler: `npm install -g wrangler`
2. Deploy the `dist` directory:
   ```bash
   wrangler pages deploy dist
   ```
