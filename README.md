# Sortedd

Sortedd is an AI-powered learning platform built for students who want to turn a single topic into a full study experience without spending three hours manually building a syllabus and then still forgetting what they were studying.

This project combines authentication, course generation, study materials, quizzes, flashcards, and a premium upgrade flow into one place. In short, it is a study companion that tries to make learning feel less like a spreadsheet and more like a system that actually works.

----------------------------------------

## Why this project exists

Let us be honest. Learning is already hard enough. Adding the extra burden of planning every chapter, writing notes, making flashcards, and inventing quiz questions is a very creative way to lose motivation.

Sortedd aims to reduce that friction by helping users:

- create a course outline from a topic
- generate structured study content with AI
- explore notes, quizzes, flashcards, and mind maps
- track their learning progress in one dashboard
- upgrade to premium features when they want more

It is practical, slightly ambitious, and very much built by someone who has stared at a blank study plan and thought, “There has to be a better way.”

----------------------------------------

## What Sortedd does

Sortedd is designed as a modern learning management experience with AI support. A user can sign in, create a course, provide a topic and difficulty, and receive a structured learning plan that can be explored through different study modes.

### Core features

- AI-generated course outlines
- Chapter-based study content
- Notes and chapter summaries
- Quizzes for self-assessment
- Flashcards for revision
- Mind map style learning views
- User dashboard for course tracking
- Authentication and protected routes
- Stripe-based premium upgrade flow

----------------------------------------

## How the app works

1. A user signs in and opens the dashboard.
2. They create a new course by entering a topic, category, and difficulty.
3. The app generates a course outline using AI.
4. The system creates supporting study materials such as chapter notes and quiz content.
5. The learner can navigate through the generated course and study in their preferred format.

The experience is built to feel like a guided study workspace rather than a static course page.

----------------------------------------

## Tech stack

Sortedd is built with a modern web stack:

- Next.js for the application framework
- React for the UI
- Tailwind CSS for styling
- Clerk for authentication
- PostgreSQL with Drizzle ORM for data storage
- Gemini-based AI generation for course content
- Stripe for premium checkout and payments
- Inngest for background workflows

----------------------------------------

## Project structure

A quick look at the main folders:

- app/ - pages, routes, dashboard, and course experience
- app/api/ - API endpoints for course generation, study content, and payments
- configs/ - database and AI configuration
- inngest/ - background jobs and workflow handling
- components/ - reusable UI components

----------------------------------------

## Getting started

### Prerequisites

Before running the project locally, make sure you have:

- Node.js 18 or newer
- npm
- A PostgreSQL or Neon database
- A Clerk account and API keys
- A Gemini API key
- A Stripe account if you want to test payments

----------------------------------------

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd sorted
```

----------------------------------------

### 2. Install dependencies

```bash
npm install
```

----------------------------------------

### 3. Create your environment file

Create a file named .env.local in the project root and add the following variables:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_DATABASE_CONNECTION_STRING=your_postgres_or_neon_connection_string
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_HOST_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY=your_monthly_price_id
STRIPE_WEB_HOOK_KEY=your_stripe_webhook_secret
```

### Environment variable notes

- The app uses Clerk for authentication, so the Clerk keys are required for sign-in and protected routes.
- The database connection string is required for storing course and user data.
- Gemini is used for AI-generated course content.
- Stripe is only needed if you want to test the premium upgrade experience.
- If you are not working on the payment flow, you can leave Stripe values empty and focus on the learning experience first.

----------------------------------------

### 4. Run the app locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

----------------------------------------

### 5. Database setup

This project uses Drizzle with a PostgreSQL-compatible database. Make sure your connection string is valid and that the database is reachable.

If you are using Drizzle for schema management, the schema definitions are located in:

- configs/schema.js
- drizzle.config.js

----------------------------------------

## How to use the app

Once the app is running:

1. Open the homepage and navigate to the dashboard.
2. Sign in or create an account.
3. Go to the course creation flow.
4. Enter a topic, choose your course category, and set a difficulty level.
5. Let the app generate the study plan.
6. Explore the generated content through notes, quizzes, flashcards, or mind maps.

If you are a student, this is the part where the app quietly does half the planning for you while you pretend you were always this organized.

----------------------------------------

## Common troubleshooting

### Authentication issues

If sign-in or route protection is not working:

- verify your Clerk keys in .env.local
- confirm that the app is using the correct publishable and secret keys
- check whether your Clerk domain settings are correct

### AI generation issues

If course generation fails:

- confirm that GEMINI_API_KEY is present and valid
- review the server logs for AI request errors
- check whether the request payload is properly formatted

### Database issues

If the app cannot access data:

- make sure the database connection string is correct
- verify that your database is running and accepting connections
- confirm that the schema exists in the database

----------------------------------------

## Future direction

This project already has a strong foundation, but there is always room for improvement. Some natural next steps include:

- better progress tracking
- improved study personalization
- richer quiz and flashcard interactions
- stronger analytics for learner performance
- cleaner onboarding and UX polish

The goal is simple: make learning feel less chaotic and a little more intentional.

----------------------------------------

## Screenshots

A project like this becomes much easier to understand when you can see it in action. Add your screenshots to a screenshots folder and reference them here.

Example structure:

```text
screenshots/
  dashboard.png
  course-creation.png
  study-view.png
```

You can then display them like this:

```md
![Dashboard view](screenshots/dashboard.png)
![Course creation view](screenshots/course-creation.png)
![Study experience view](screenshots/study-view.png)
```

----------------------------------------

## Contributing

Contributions are welcome if you want to make Sortedd better.

### How to contribute

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes locally.
5. Open a pull request with a clear description.

### Suggested areas to improve

- better study personalization
- improved quiz and flashcard experience
- stronger progress tracking
- bug fixes and performance improvements
- better UI polish and accessibility

----------------------------------------

## License

This project is currently unlicensed. If you want to share it publicly, the most common choice is the MIT License.

A simple MIT license notice would look like this:

```md
MIT License

Copyright (c) 2026 Sortedd

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

If you want, I can also add a full LICENSE file to the repository for you.

----------------------------------------

## Final note

Sortedd is more than a project title. It is an attempt to make studying smarter, faster, and slightly less painful. If you are building it as a student, that is already a solid engineering story.

It is a good project to showcase because it combines real product thinking, AI integration, authentication, database flow, and a full user experience in one place. That is a very respectable engineering stack for a student project.
