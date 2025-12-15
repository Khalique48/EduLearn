# EduLearn - EdTech Course Management Platform

## Overview
A full-stack EdTech platform built with Next.js 16, TypeScript, and MongoDB. This application demonstrates sophisticated CRUD operations for course management with a beautiful, modern UI built using Tailwind CSS and shadcn/ui components.

## Tech Stack
- **Frontend/Backend**: Next.js 16 with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS with shadcn/ui components
- **Validation**: Zod for schema validation
- **UI Components**: Radix UI primitives

## Project Structure
```
src/
├── app/
│   ├── api/
│   │   └── courses/
│   │       ├── route.ts         # GET all courses, POST new course
│   │       └── [id]/route.ts    # GET, PUT, DELETE single course
│   ├── courses/
│   │   ├── page.tsx             # Browse courses page
│   │   └── manage/page.tsx      # CRUD management page
│   ├── layout.tsx               # Root layout with Toaster
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Global styles
├── components/
│   └── ui/                      # shadcn/ui components
├── hooks/
│   └── use-toast.ts             # Toast notifications hook
└── lib/
    ├── models/
    │   └── Course.ts            # Mongoose Course model
    ├── validations/
    │   └── course.ts            # Zod validation schemas
    ├── mongodb.ts               # MongoDB connection
    └── utils.ts                 # Utility functions
```

## Features
- **Beautiful Landing Page**: Hero section, features, testimonials, categories, and CTA
- **Course Browsing**: Search, filter by category and level
- **Full CRUD Operations**: Create, Read, Update, Delete courses
- **Form Validation**: Client and server-side validation with Zod
- **Responsive Design**: Mobile-first approach
- **Toast Notifications**: Success/error feedback
- **Confirmation Dialogs**: Safe delete operations

## Environment Variables
- `MONGODB_URI`: MongoDB connection string (required)

## API Endpoints
- `GET /api/courses` - List courses with pagination and filtering
- `POST /api/courses` - Create a new course
- `GET /api/courses/:id` - Get single course
- `PUT /api/courses/:id` - Update a course
- `DELETE /api/courses/:id` - Delete a course

## Running the Application
```bash
npm run dev
```
Application runs on port 5000.

## Recent Changes
- December 2025: Initial project setup with full CRUD functionality
- Beautiful landing page with animations and gradients
- Course management dashboard with edit/delete capabilities

## User Preferences
- Using TypeScript for type safety
- shadcn/ui components with Radix UI
- Tailwind CSS for styling
- MongoDB as database

## House of Edtech Assignment
This project is built as part of the Fullstack Developer Fulltime Assignment 1 for House of Edtech, demonstrating proficiency in Next.js 16, React.js, TypeScript, Tailwind CSS, and MongoDB.
