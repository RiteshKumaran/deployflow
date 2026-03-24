# 🚀 DeployFlow

A minimal, production-quality Node.js app with a complete CI/CD pipeline using GitHub Actions and Docker.

## Project Structure

```
deployflow/
├── src/index.js              # Express app (/, /health routes)
├── tests/index.test.js       # Jest tests
├── .github/workflows/ci.yml  # GitHub Actions CI/CD pipeline
├── Dockerfile                # Docker containerization
├── .dockerignore             # Files excluded from Docker build
├── .gitignore                # Files excluded from Git
├── package.json              # Dependencies & scripts
└── README.md                 # You are here
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

Installs Express (runtime) and Jest + Supertest (testing).

### 2. Run the app locally

```bash
npm start
```

Starts the server on `http://localhost:3000`.

### 3. Run in dev mode (auto-restart on changes)

```bash
npm run dev
```

Uses Node.js `--watch` flag — no extra dependencies needed.

### 4. Run tests

```bash
npm test
```

Runs Jest tests to verify both routes return correct responses.

## Docker

### Build the Docker image

```bash
docker build -t deployflow .
```

Creates a lightweight Alpine-based container image.

### Run the container

```bash
docker run -p 3000:3000 deployflow
```

Maps container port 3000 to your machine. Visit `http://localhost:3000`.

### Verify it's running

```bash
curl http://localhost:3000/        # → {"status":"success","message":"App running"}
curl http://localhost:3000/health  # → {"status":"OK"}
```

## Push to GitHub

```bash
# Initialize a Git repo (skip if already done)
git init
git branch -M main

# Stage and commit all files
git add .
git commit -m "Initial commit: DeployFlow CI/CD project"

# Add your GitHub remote and push
git remote add origin https://github.com/<your-username>/deployflow.git
git push -u origin main
```

Once pushed, GitHub Actions will automatically run the CI/CD pipeline.

## CI/CD Pipeline

The pipeline (`.github/workflows/ci.yml`) runs on every push or PR to `main`:

| Step | What it does |
|------|-------------|
| **Checkout** | Pulls the latest code |
| **Setup Node.js** | Installs Node.js 20 with npm caching |
| **Install deps** | Runs `npm ci` for a clean install |
| **Run tests** | Executes `npm test` |
| **Build Docker** | Builds the Docker image (only if tests pass) |

## License

MIT
