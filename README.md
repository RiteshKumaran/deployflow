# 🚀 DeployFlow v2

A production-quality Node.js app with a complete CI/CD pipeline, Docker Compose multi-container architecture, Nginx reverse proxy, and application monitoring.

## Architecture

```
                    ┌─────────────────────────────────────────┐
                    │           Docker Compose Network         │
  User Request      │                                         │
  ────────────►     │  ┌─────────┐    ┌─────────┐    ┌─────┐ │
  Port 80           │  │  Nginx  │───►│ Express │───►│Mongo│ │
  ◄────────────     │  │ (proxy) │    │  (app)  │    │(db) │ │
  Response          │  └─────────┘    └─────────┘    └─────┘ │
                    └─────────────────────────────────────────┘
```

## Project Structure

```
deployflow/
├── src/
│   ├── index.js              # Express app (/, /health, /metrics)
│   ├── config.js             # Environment-based configuration
│   └── middleware/
│       └── logger.js         # Request logging middleware
├── tests/
│   └── index.test.js         # Jest tests (3 tests)
├── nginx/
│   └── nginx.conf            # Reverse proxy configuration
├── .github/
│   └── workflows/
│       └── ci.yml            # CI/CD: lint → audit → test → build
├── docker-compose.yml        # Production: app + mongo + nginx
├── docker-compose.dev.yml    # Dev overrides (hot-reload, debug ports)
├── Dockerfile                # Multi-stage production build
├── Makefile                  # Developer shortcuts
├── .eslintrc.json            # Code quality rules
├── .env.example              # Environment variable template
├── .dockerignore             # Docker build exclusions
├── .gitignore                # Git exclusions
├── package.json              # Dependencies & scripts
└── README.md                 # You are here
```

## Quick Start

### Run Locally (No Docker)

```bash
# Install dependencies
npm install

# Start the server
npm start

# Test the endpoints
curl http://localhost:3000/          # → {"status":"success","message":"App running"}
curl http://localhost:3000/health    # → {"status":"OK"}
curl http://localhost:3000/metrics   # → {uptime, memory, requestCount, ...}
```

### Run with Docker Compose

```bash
# Start all services (app + MongoDB + Nginx)
make dev

# Or without make:
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

# Test through Nginx (port 80)
curl http://localhost/
curl http://localhost/health
curl http://localhost/metrics
```

### Run Tests

```bash
npm test                  # Run tests
npm run test:coverage     # Run tests with coverage report
npm run lint              # Check code quality
```

## Makefile Commands

| Command | Description |
|---------|-------------|
| `make dev` | Start dev environment (hot-reload) |
| `make prod` | Start production environment |
| `make test` | Run tests |
| `make lint` | Run linter |
| `make build` | Build production Docker image |
| `make clean` | Stop all containers, remove volumes |
| `make logs` | Follow live container logs |

## CI/CD Pipeline

Runs automatically on every push/PR to `main`:

```
Push to GitHub
     ↓
┌─────────┐    ┌──────────┐    ┌──────────────┐    ┌─────────────┐
│  Lint   │───►│ Security │───►│ Test +       │───►│ Build &     │
│         │    │  Audit   │    │ Coverage     │    │ Push Image  │
└─────────┘    └──────────┘    └──────────────┘    └─────────────┘
```

## Push to GitHub

```bash
git add .
git commit -m "feat: DeployFlow v2 — Docker Compose, Nginx, enhanced CI/CD"
git remote add origin https://github.com/<your-username>/deployflow.git
git push -u origin main
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | App status |
| `/health` | GET | Health check (used by Docker & load balancers) |
| `/metrics` | GET | System metrics (uptime, memory, request count) |

## License

MIT
