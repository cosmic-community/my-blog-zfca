# My Blog - Creative Portfolio

![App Preview](https://imgix.cosmicjs.com/7f94f630-3e84-11f1-a169-fd69d33cc743-autopilot-photo-1506126613408-eca07ce68773-1776887422022.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern blog built with Next.js 16 and Cosmic CMS featuring posts, authors, and categories with an atmospheric, creative design.

## Features

- 📝 Dynamic blog posts with rich content and featured images
- 👤 Author profiles with bios and avatars
- 🏷️ Category-based content organization
- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Server-side rendering with Next.js 16
- 🔍 SEO-optimized with dynamic metadata
- 📱 Fully responsive on all devices

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69e926319a48165dfbd3f307&clone_repository=69e9271b9a48165dfbd3f32d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories. User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Content management
- **Inter Font** - Modern typography

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with authors and categories
const posts = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const post = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types: **Posts**, **Authors**, and **Categories**. All content is fetched server-side using the Cosmic SDK with depth=1 to include related objects.

## Deployment Options

Deploy to Vercel or Netlify. Set your environment variables in the hosting platform's dashboard.

<!-- README_END -->