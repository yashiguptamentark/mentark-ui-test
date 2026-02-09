# Analysis Info Routes

Here are the URLs for the newly implemented Analysis Info Screens.

## JEE
- `http://localhost:3000/jee/diagnostic/11th/info`
- `http://localhost:3000/jee/diagnostic/12th/info`
- `http://localhost:3000/jee/diagnostic/repeater/info`

## NEET
- `http://localhost:3000/neet/diagnostic/11th/info`
- `http://localhost:3000/neet/diagnostic/12th/info`
- `http://localhost:3000/neet/diagnostic/repeater/info`

## Graduate Analytics
 The Graduate Analytics info screen is a single dynamic route that adapts content based on the user's context (Degree, Stream, Year).

- Base URL: `http://localhost:3000/graduate-analytics/info`

**How to access specific content:**
This route relies on `sessionStorage` or URL context. In the app flow, it is accessed via the Graduate Analytics wizard (`/graduate-analytics`).

For testing purposes, the route attempts to resolve content for:
- **Science:** BSc Mathematics, Biology, CS, Chemistry, Physics (Years 1-3)
- **Commerce:** BCom, BBA (Years 1-3)
- **Arts:** Psychology, Sociology, Political Science, Mass Communication (Years 1-3)
- **Pharma:** B.Pharm (Years 1-4)
