import { auth, clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)','/create','/course(.*)'])

export default clerkMiddleware(async(auth,req) =>{
    if (isProtectedRoute(req)) await auth.protect()
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};


// import {clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// const isProtectedRoute = createRouteMatcher([
//   "/dashboard(.*)",
//   "/create",
//   "/course(.*)"
// ]);

// export default clerkMiddleware((auth, req) => {
//   // ✅ Allow public access to this API route
//   if (req.nextUrl.pathname.startsWith("/api/user-details")) {
//     return;
//   }

//   // ✅ Protect restricted pages
//   if (isProtectedRoute(req)) {
//     auth().protect();
//   }
// });

// export const config = {
//   matcher: [
//     // Skip Next.js internals and all static files
//     "/((?!_next|[^?]*\\.(?:html?|css|js|jpe?g|png|gif|svg|json|ico|woff2?)).*)",
//   ],
// };
