# CloudVandana Salesforce CRUD

React + Express application for Salesforce standard object CRUD.

## Assignment coverage
- OAuth 2.0 Authorization Code flow with PKCE through Salesforce External Client App.
- Central dropdown for Account, Opportunity, Lead, Contact and Case.
- 5–7 selected fields for each object.
- Read 20 records per request; IntersectionObserver requests the next 20 on scroll.
- View, create, update and delete records.
- Salesforce REST API integration.
- Express serves the built React application for single-service deployment.

## Install and run
Node.js 20+ required.

```bash
npm run install:all
```

Copy `.env.example` to `.env` and enter your own Salesforce credentials. Do not send or commit `.env`.

```bash
npm start
```
In another terminal:
```bash
cd frontend
npm run dev
```
Open http://localhost:5173. During local development, the React app calls the API at http://localhost:5000.

## Salesforce setup you must do
1. In your Developer Org Setup, create/open an External Client App.
2. Enable OAuth and the OAuth 2.0 Authorization Code flow (response_type=code).
3. Add callback URL exactly `http://localhost:5000/auth/callback`.
4. Add `api` and `refresh_token` (offline access) scopes.
5. Ensure the OAuth policy allows your Salesforce user to authorize the app.
6. Copy Consumer Key to `SALESFORCE_CLIENT_ID`, Consumer Secret to `SALESFORCE_CLIENT_SECRET`.
7. Set `MOCK_MODE=false`, save `.env`, restart server.
8. Use Connect Salesforce and approve access.

**unsupported_response_type:** Salesforce is rejecting `response_type=code`. Reopen the exact External Client App and enable/save Authorization Code flow. Do not select Implicit flow. Ensure app is active/available and callback is an exact match. Start login from `http://localhost:5000/auth/login`, not a shortened/copied URL.

## Test
You can set `MOCK_MODE=true` temporarily to verify UI with local sample records. Demo mode does not connect to Salesforce and does not satisfy real CRUD verification. For final test set it to false and test each of the five objects against your Developer Org. Salesforce permissions, required fields and validation rules depend on your org/profile.

## Build and deploy
```bash
npm run build
npm start
```
The Express app serves `frontend/dist`. Deploy as one Node web service. Example build command: `npm run install:all && npm run build`; start command: `npm start`. Set environment variables in the hosting dashboard. Use the deployed HTTPS origin for `FRONTEND_URL` and `https://YOUR-DOMAIN/auth/callback` for `SALESFORCE_CALLBACK_URL`, then update the callback URL in Salesforce to exactly match. Free hosting availability and sleep limits vary.

## Git
```bash
git init
git add .
git commit -m "Build Salesforce CRUD application"
```
Create a GitHub repository and follow GitHub's instructions to add the remote and push. Confirm `.env` is not tracked.

## Limitations to address before production
- This assignment build keeps OAuth tokens in process memory for one local/single-user session. It is not a multi-user production auth system.
- SOQL OFFSET has a maximum; implement Salesforce query-locator (`nextRecordsUrl`) pagination for very large datasets.
- Salesforce field-level security, object permissions and custom validation rules apply.
