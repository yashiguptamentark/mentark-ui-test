# Fixing 500 Internal Server Errors on Question Pages

## The Issue
The application is currently experiencing widespread "Internal Server Error" (500) messages on all question and results pages.

**Technical Root Cause:**
- The codebase was updated to support **Next.js 15/16**, which requires `params` (route parameters) to be handled as Promises.
- To unwrap these Promises in client components, we used the `use()` hook from React. 
- However, our server environment is running **React 18.3.1**. The `use()` hook is a **React 19** feature and is not available in React 18, causing the application to crash.

## The Solution: Architecture Refactoring
We will refactor the routing logic to be compatible with both Next.js 15/16 and React 18. Instead of using `use(params)` inside client components, we will use a **Server-Side Wrapper** pattern.

### 1. Split into Wrapper and Client View
For every dynamic route (e.g., `[courseId]/page.tsx`), we will split it into two files:

- **`page.tsx` (Server Component):** This will remain a server component. It will `await` the `params` promise and then pass the plain data to a client component.
- **`AnalyticsClient.tsx` (Client Component):** This will contain all the UI and interaction logic. It will receive `courseId` as a regular prop.

### 2. Benefits
- **Zero Runtime Crashes:** By removing `use()`, we eliminate the React 18 incompatibility.
- **Next.js 15/16 Compliant:** We still follow the requirement of awaiting `params` on the server side.
- **Improved Performance:** Some logic can now be handled on the server before the client even loads.

## Affected Files
I will be applying these changes to the following locations:
1. `src/app/graduate-analytics/[courseId]/page.tsx`
2. `src/app/graduate-analytics/[courseId]/results/page.tsx`
3. Generic static overrides (e.g., `bpharm-y1`, `bsc-math-y1`) to ensure they no longer pass Promises where not needed.

## Next Steps
Once this plan is approved, I will proceed with the refactor. You will see new `*Client.tsx` files appearing in the `[courseId]` and `results` directories.
