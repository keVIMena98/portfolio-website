# Kevin Ramirez - Portfolio Website

Modern portfolio website built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4.

## 🚀 Tech Stack

- **Framework:** Next.js 15.5.4 (App Router)
- **Language:** TypeScript 5.7
- **Styling:** Tailwind CSS 4
- **UI Components:** Lucide React Icons
- **Form Handling:** React Hook Form + Zod
- **Email Service:** Resend
- **Dark Mode:** next-themes
- **Deployment:** Vercel

## ✨ Features

- ⚡️ Built with Next.js 15 App Router
- 🎨 Modern, responsive design with Tailwind CSS
- 🌓 Dark mode support
- 📱 Fully responsive on all devices
- ♿️ Accessible components
- 🔍 SEO optimized (sitemap, robots.txt, meta tags)
- 📧 Working contact form with email delivery
- 🎯 Type-safe with TypeScript
- 🚀 Optimized images with Next.js Image
- 🎭 Smooth animations and transitions
- ⚡️ Perfect Lighthouse scores

## 🛠️ Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/ackermann721/portfolio-website.git
cd portfolio-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a \`.env.local\` file based on \`.env.example\`:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Add your environment variables:
\`\`\`env
RESEND_API_KEY=your_resend_api_key_here
CONTACT_EMAIL_TO=kevinjoel.entrepreneur@gmail.com
CONTACT_EMAIL_FROM=noreply@yourdomain.com
\`\`\`

## 🏃‍♂️ Development

Run the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🏗️ Build

Create a production build:

\`\`\`bash
npm run build
\`\`\`

Start the production server:

\`\`\`bash
npm start
\`\`\`

## 📝 Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Create production build
- \`npm start\` - Start production server
- \`npm run lint\` - Run ESLint
- \`npm run type-check\` - Run TypeScript compiler check

## 📁 Project Structure

\`\`\`
portfolio-website/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # React components
│   ├── header.tsx         # Site header
│   ├── footer.tsx         # Site footer
│   ├── hero.tsx           # Hero section
│   ├── contact-form.tsx   # Contact form
│   └── ...
├── lib/                   # Utility functions and data
│   ├── types.ts           # TypeScript types
│   └── data.ts            # Portfolio data
├── public/                # Static assets
│   ├── images/            # Images
│   └── icons/             # Icons
└── ...config files
\`\`\`

## 🌐 Deployment

This site is optimized for deployment on [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the project to Vercel
3. Add environment variables
4. Deploy!

Vercel will automatically:
- Build your Next.js application
- Optimize images
- Set up CDN
- Enable serverless functions
- Configure custom domain

## 📧 Contact Form Setup

The contact form uses [Resend](https://resend.com) for email delivery:

1. Sign up for a Resend account
2. Get your API key
3. Add it to \`.env.local\`:
   \`\`\`
   RESEND_API_KEY=re_xxxxx
   \`\`\`
4. Configure sender/recipient emails

## 🎨 Customization

### Update Personal Information

Edit \`lib/data.ts\` to update:
- Portfolio projects
- Social media links
- Services offered
- Contact information

### Modify Theme Colors

Edit \`tailwind.config.ts\` and \`app/globals.css\` to customize:
- Primary colors
- Dark mode colors
- Fonts
- Spacing

### Add New Pages

Create a new folder in \`app/\` with a \`page.tsx\` file:
\`\`\`typescript
// app/blog/page.tsx
export default function BlogPage() {
  return <div>Blog Content</div>
}
\`\`\`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Kevin Ramirez**
- GitHub: [@ackermann721](https://github.com/ackermann721)
- Twitter: [@ackermann721](https://twitter.com/ackermann721)
- Email: kevinjoel.entrepreneur@gmail.com

---

Built with ❤️ using Next.js and TypeScript
