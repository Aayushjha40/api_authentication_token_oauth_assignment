# API Authentication Assignment — Report Outline

## 1. Introduction
Explain API authentication and why applications need to verify identity.

## 2. Authentication and Authorization
Define both terms and explain the difference.

## 3. Token-Based Authentication
Explain the login → token → protected request flow.

## 4. JWT
Explain header, payload, signature and expiration.

## 5. OAuth 2.0
Explain delegated authorization and authorization servers.

## 6. Token Authentication vs OAuth
Compare their purpose, complexity and use cases.

## 7. Real-World Applications
Discuss e-commerce, mobile applications, third-party integrations and social login.

## 8. Security Best Practices
Discuss HTTPS, password hashing, secret management, token expiry, authorization, validation and rate limiting.

## 9. Common Pitfalls
Discuss hard-coded secrets, plain-text passwords, missing authorization and long-lived tokens.

## 10. Practical Implementation
Describe this Express.js JWT project.

## 11. Postman Testing
Include screenshots and a table of expected vs actual results.

## 12. Conclusion
Summarize what was learned.

### Suggested Test Table

| Test | Expected | Actual | Status |
|---|---|---|---|
| GET / | 200 | Record your result | Pass/Fail |
| Valid login | 200 | Record your result | Pass/Fail |
| Wrong password | 401 | Record your result | Pass/Fail |
| Missing token | 401 | Record your result | Pass/Fail |
| Invalid token | 401 | Record your result | Pass/Fail |
| Valid token | 200 | Record your result | Pass/Fail |
| Student → admin | 403 | Record your result | Pass/Fail |
