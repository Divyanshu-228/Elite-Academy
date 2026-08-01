# Elite Academy Website CMS

A modern, reusable Content Management System (CMS) built with **Vanilla HTML, CSS, JavaScript, Supabase, and Vercel**. The project is designed to allow administrators to manage all website content through an intuitive admin dashboard without modifying the source code.

---

# Project Overview

This CMS consists of three main parts:

- **Public Website** – Displays dynamic content to visitors.
- **Admin Dashboard** – Allows administrators to manage all website sections.
- **Authentication System** – Secure login for administrators using Supabase Authentication.

The goal is to create a **fully reusable CMS** that can be adapted for future clients by changing branding and content while keeping the core architecture unchanged.

---

# Tech Stack

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

### Backend

- Supabase
  - Authentication
  - PostgreSQL Database
  - Storage

### Hosting

- Vercel

---

# Project Structure

```text
project/

│── index.html
│── style.css
│── script.js
│
├── admin/
│   │── login.html
│   │── login.css
│   │── login.js
│   │
│   │── admin.html
│   │── admin.css
│   │── admin.js
│
├── images/
│
└── supabase/               (To be added)
    │── config.js
    │── auth.js
    │── hero.js
    │── about.js
    │── courses.js
    │── updates.js
    │── faculty.js
    │── gallery.js
    │── testimonials.js
    │── faq.js
    │── contact.js
    │── enquiries.js
    └── storage.js
```

---

# Features

## Public Website

- Responsive Navigation
- Hero Slider
- About Section
- Courses
- Latest Updates
- Faculty
- Gallery
- Testimonials
- FAQ
- Contact Section
- Footer
- WhatsApp Button
- Scroll To Top
- Detail Overlay

All content is rendered dynamically using JavaScript render functions.

---

## Admin Dashboard

Content management for:

- Dashboard
- Hero
- About
- Courses
- Latest Updates
- Faculty
- Gallery
- Testimonials
- FAQ
- Contact
- Student Enquiries

Supported operations:

- Add
- Edit
- Delete
- Reorder
- Publish
- Preview

---

## Authentication

- Secure Login
- Protected Admin Dashboard
- Session Management
- Logout

---

# Planned Database Tables

```text
hero
about
about_cards
courses
updates
faculty
gallery
testimonials
faq
contact
enquiries
```
---

# Planned Storage Buckets

```text
hero-images
course-images
faculty-images
gallery-images
testimonial-images
```
---

# Development Workflow

1. Build UI
2. Connect Supabase
3. Configure Authentication
4. Create Database Tables
5. Implement CRUD
6. Upload Images to Storage
7. Connect Public Website
8. Deploy to Vercel

---

# Current Progress
## Completed

- Public website UI
- Admin Dashboard UI
- Login Page UI
- CRUD interface using temporary JavaScript arrays
- Responsive design
- Modular JavaScript structure

## In Progress

- Supabase Integration

## Pending

- Authentication
- Database
- Storage
- Deployment

---

# Development Rules

- Vanilla JavaScript only
- No React or Next.js
- No Tailwind CSS
- Keep code modular
- Use async/await
- Proper error handling
- Responsive design
- Production-ready architecture
- Reusable for multiple clients

---

# Deployment

### Frontend
- Vercel

### Backend
- Supabase
---

## License

This project contains the source code for the official ITDA website and its Content Management System (CMS).

Developed using Vanilla HTML, CSS, JavaScript, and Supabase, the system enables administrators to manage website content through a secure admin dashboard.

---

# Author
Developed by **D Codes**.