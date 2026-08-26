# API Authentication — Token & OAuth Assignment

## 1. Project Overview

This project is a hands-on demonstration of API authentication and security.

It implements a small Express.js API using **JWT token-based authentication**. The API includes protected endpoints that require a valid Bearer token.

The project is designed to satisfy an assignment covering:

- Why API authentication is important
- Token-based authentication
- JWT
- OAuth 2.0 concepts
- Authentication vs authorization
- Real-world examples
- API security best practices
- Common authentication pitfalls
- Postman testing
- Hands-on security testing
- GitHub submission

> Important: This project demonstrates JWT authentication for learning. The default JWT secret is only for local development and must be replaced in a real deployment.

---

# 2. Technologies Used

- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs
- Postman
- Git/GitHub

---

# 3. Prerequisites

Install:

- Node.js 18+ recommended
- npm
- VS Code
- Postman
- Git

Check:

```bash
node --version
npm --version
```

---

# 4. Installation

Open a terminal in this project folder:

```bash
npm install
```

---

# 5. Start the API

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

The API runs at:

```text
http://localhost:3000
```

---

# 6. Demo Login Credentials

The local demo user is:

```text
Username: student
Password: password123
```

These credentials are intentionally included for local assignment testing.

Do not use these credentials in a real application.

---

# 7. API Endpoints

## Public Endpoint

### GET /

No authentication is required.

```text
GET http://localhost:3000/
```

---

## Login

### POST /api/login

Request:

```json
{
  "username": "student",
  "password": "password123"
}
```

Response contains a JWT:

```json
{
  "message": "Login successful",
  "token": "eyJ...",
  "tokenType": "Bearer",
  "expiresIn": "30m"
}
```

Copy the returned token for testing protected endpoints.

---

## Protected Profile

### GET /api/profile

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

---

## Protected Notes

### GET /api/notes

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

---

## Admin-only Endpoint

### GET /api/admin

This endpoint requires:

1. A valid JWT
2. An `admin` role

The demo user has the `student` role, so this endpoint intentionally returns:

```text
403 Forbidden
```

This demonstrates the difference between authentication and authorization.

---

# 8. Authentication vs Authorization

## Authentication

Authentication answers:

> Who are you?

Example:

```text
username + password
        ↓
verify identity
        ↓
issue JWT
```

## Authorization

Authorization answers:

> What are you allowed to access?

Example:

```text
JWT says role = student
        ↓
admin endpoint checks role
        ↓
403 Forbidden
```

A user can be authenticated but still not have permission to access a resource.

---

# 9. Token-Based Authentication

Token authentication works approximately like this:

```text
Client
  |
  | username + password
  ↓
API / Login
  |
  | verify credentials
  ↓
JWT token
  |
  | Authorization: Bearer <token>
  ↓
Protected API
  |
  ↓
Verify JWT
  |
  ↓
Return protected data
```

The server signs the token using a secret. On later requests, the server verifies the token.

---

# 10. JWT

JWT stands for **JSON Web Token**.

A JWT commonly contains:

- Header
- Payload
- Signature

Example payload:

```json
{
  "sub": 1,
  "username": "student",
  "role": "student"
}
```

The token is signed so the server can detect tampering.

Do not put passwords, API secrets, or other sensitive information into the JWT payload.

---

# 11. OAuth 2.0

OAuth 2.0 is an authorization framework that allows an application to obtain limited access to resources without receiving the user's password.

A simplified OAuth flow is:

```text
User
  ↓
Client Application
  ↓
Authorization Server
  ↓
User grants permission
  ↓
Authorization Code
  ↓
Client exchanges code
  ↓
Access Token
  ↓
Resource/API Server
```

OAuth is commonly used for scenarios such as:

- Sign in with Google
- Accessing a user's GitHub resources
- Connecting third-party applications
- Delegated API access

OAuth is primarily about delegated authorization. Authentication and identity are commonly layered on top using OpenID Connect.

---

# 12. Token Authentication vs OAuth

| Feature | JWT Token Authentication | OAuth 2.0 |
|---|---|---|
| Main idea | API validates a token | Delegated authorization framework |
| Typical use | Internal/simple APIs | Third-party access |
| Token | Often JWT | Access token may be JWT or opaque |
| Authorization server | Optional | Central part of OAuth |
| Example | Student API | Login/consent with Google |
| Complexity | Lower | Higher |
| Best for | Simple controlled systems | Delegated access and integrations |

---

# 13. Real-World Examples

## Example 1 — E-commerce API

A customer logs into an online store.

```text
Login
 ↓
Access token
 ↓
GET /orders
 ↓
API validates token
 ↓
Customer's orders
```

The token allows the API to identify the customer and apply access rules.

## Example 2 — Third-Party Application

A productivity application wants permission to access a user's calendar.

Instead of asking for the user's Google password, the application can use an OAuth authorization flow.

The user grants selected permissions and the application receives an access token.

## Example 3 — Mobile Application

A mobile application can authenticate a user and then include a token in API requests.

The API verifies the token before returning private information.

---

# 14. Postman Testing Guide

## Test 1 — Public Endpoint

Create:

```text
GET http://localhost:3000/
```

Click **Send**.

Expected:

```text
200 OK
```

---

## Test 2 — Login

Create:

```text
POST http://localhost:3000/api/login
```

Choose:

```text
Body → raw → JSON
```

Use:

```json
{
  "username": "student",
  "password": "password123"
}
```

Expected:

```text
200 OK
```

Copy the JWT from the response.

---

## Test 3 — Protected Endpoint Without Token

Create:

```text
GET http://localhost:3000/api/profile
```

Do not add an Authorization header.

Expected:

```text
401 Unauthorized
```

This proves that the endpoint is protected.

---

## Test 4 — Protected Endpoint With Token

Use:

```text
GET http://localhost:3000/api/profile
```

In Postman:

```text
Authorization
→ Type: Bearer Token
→ Token: paste JWT
```

Expected:

```text
200 OK
```

---

## Test 5 — Invalid Token

Use:

```text
Authorization: Bearer invalid-token
```

Expected:

```text
401 Unauthorized
```

---

## Test 6 — Admin Authorization

Use a valid student token:

```text
GET http://localhost:3000/api/admin
```

Expected:

```text
403 Forbidden
```

This demonstrates authorization.

---

# 15. Security Testing Checklist

Perform these tests and record the results in your report.

| Test | Expected Result |
|---|---|
| Public endpoint | 200 |
| Login with valid credentials | 200 |
| Login with wrong password | 401 |
| Protected API without token | 401 |
| Protected API with invalid token | 401 |
| Protected API with valid token | 200 |
| Student accessing admin endpoint | 403 |
| Unknown endpoint | 404 |

Take screenshots of Postman responses for your report.

---

# 16. Security Best Practices

## Use HTTPS

Production APIs should use HTTPS so credentials and tokens are encrypted in transit.

## Never hard-code production secrets

Use environment variables:

```text
JWT_SECRET=strong-random-secret
```

For example, the application reads:

```js
process.env.JWT_SECRET
```

## Hash passwords

Passwords should never be stored as plain text.

This project uses:

```js
bcrypt.hashSync()
bcrypt.compare()
```

## Short-lived access tokens

Access tokens should have an appropriate expiration time.

This demo uses:

```text
30 minutes
```

## Validate input

Always validate incoming request data.

## Use authorization checks

Authentication alone is not enough. Verify that the authenticated user is allowed to perform the requested action.

## Rate limiting

Production APIs should consider rate limiting to reduce brute-force attacks.

## Do not expose sensitive information

Do not put passwords, secrets, or unnecessary personal information into tokens or API responses.

## Rotate secrets

Production signing secrets should be managed securely and rotated according to the organization's security policy.

---

# 17. Common Pitfalls

### Pitfall 1 — No authentication

A private endpoint is accessible without a token.

### Pitfall 2 — Weak secrets

Using predictable JWT secrets makes token security weaker.

### Pitfall 3 — Plain-text passwords

Never store:

```text
password123
```

directly in a production database.

### Pitfall 4 — Confusing authentication with authorization

A valid login does not automatically mean the user can access every resource.

### Pitfall 5 — No token expiration

Long-lived tokens increase the impact of token theft.

### Pitfall 6 — Sending tokens insecurely

Use HTTPS in production.

### Pitfall 7 — Trusting client-provided roles

The server must determine authorization based on trusted server-side data or verified claims.

### Pitfall 8 — Logging secrets

Do not print passwords, tokens, or secret keys into application logs.

---

# 18. Environment Variable for Production

For a real deployment, set:

```text
JWT_SECRET=replace-with-a-long-random-secret
PORT=3000
```

Then run:

```bash
npm start
```

Never commit a `.env` file containing real secrets to GitHub.

---

# 19. Project Structure

```text
api_authentication_token_oauth_assignment/
│
├── src/
│   └── server.js
│
├── middleware/
├── routes/
├── docs/
├── package.json
├── README.md
└── .gitignore
```

The empty `middleware` and `routes` folders are included to show how the project could be expanded into a larger production-style architecture.

---

# 20. Report Content

For the written assignment, explain:

1. What is API authentication?
2. Why is API authentication important?
3. Authentication vs authorization.
4. Token-based authentication.
5. JWT.
6. OAuth 2.0.
7. Token authentication vs OAuth.
8. Real-world use cases.
9. API security best practices.
10. Common implementation pitfalls.
11. Hands-on Postman testing.
12. Test results.
13. Conclusion.

---

# 21. Screenshots Recommended for Submission

Take screenshots of:

1. Project running in terminal.
2. GET `/`.
3. Successful login.
4. JWT response.
5. Protected endpoint without token — 401.
6. Protected endpoint with valid token — 200.
7. Invalid token — 401.
8. Student accessing admin endpoint — 403.
9. GitHub repository.
10. Project source code.

---

# 22. GitHub Submission

Create a repository such as:

```text
api-authentication-token-oauth
```

Run:

```bash
git init
git add .
git commit -m "Add API authentication assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/api-authentication-token-oauth.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

Submit the GitHub repository URL.

---

# 23. Suggested Presentation Script

You can explain the project in about one minute:

> "I created a Node.js and Express API that demonstrates token-based authentication using JWT. The user first sends a username and password to the login endpoint. After successful authentication, the server generates a short-lived JWT. The client sends this token in the Authorization Bearer header when accessing protected endpoints. The server verifies the token before returning private data. I also implemented an admin-only endpoint to demonstrate the difference between authentication and authorization. I tested the API in Postman using valid credentials, missing tokens, invalid tokens, and insufficient permissions. The assignment also explains OAuth 2.0, real-world use cases, security best practices, and common authentication pitfalls."

---

# 24. Final Checklist

- [ ] Node.js installed
- [ ] `npm install` completed
- [ ] API starts successfully
- [ ] Login endpoint works
- [ ] JWT is generated
- [ ] Protected endpoint requires token
- [ ] Invalid token returns 401
- [ ] Missing token returns 401
- [ ] Authorization failure returns 403
- [ ] Password is hashed
- [ ] Token has expiration
- [ ] Postman tests completed
- [ ] Screenshots captured
- [ ] Report completed
- [ ] GitHub repository created
- [ ] GitHub link submitted

---

## Educational Note

This project is intentionally small so the authentication flow is easy to understand and test. For production systems, use a mature identity provider or security architecture, HTTPS, secure secret management, input validation, rate limiting, logging/monitoring, proper key rotation, and a carefully designed authorization model.
