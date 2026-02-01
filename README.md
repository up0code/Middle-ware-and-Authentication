# Middleware Auth Project

A Node.js Express backend with authentication and logging middleware.

## Setup

1. Install dependencies: `npm install`

2. Create `.env` file with:
   ```
   SECRET_KEY=your_secret_key
   PORT=3000
   ```

3. Run the server: `node index.js`

## Routes

- `GET /log-test`: Demonstrates logging middleware (logs request method and URL to console)

- `GET /protected`: Protected route requiring `Authorization` header with the `SECRET_KEY` value

## Testing

Use Postman, curl, or any HTTP client.

### Examples with curl:

- Test logging: `curl http://localhost:3000/log-test`

- Test protected without auth: `curl http://localhost:3000/protected` (should return 401)

- Test protected with auth: `curl -H "Authorization: your_secret_key" http://localhost:3000/protected` (should return 200)

## Middleware

- **Logger Middleware**: Logs the HTTP method and URL for each request.

- **Auth Middleware**: Checks for the `Authorization` header and verifies it matches the `SECRET_KEY` from `.env`.

## Pushing to GitHub

1. Create a new repository on GitHub.

2. Run the following commands:

   ```
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

Replace `your-username` and `your-repo-name` with your actual GitHub username and repository name.