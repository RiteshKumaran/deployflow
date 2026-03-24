.PHONY: help dev prod test lint build clean logs

help:
	@echo ""
	@echo "  🚀 DeployFlow Commands"
	@echo "  ─────────────────────────────────────"
	@echo "  make dev      Start dev environment (Docker Compose)"
	@echo "  make prod     Start production environment"
	@echo "  make test     Run tests"
	@echo "  make lint     Run linter"
	@echo "  make build    Build production Docker image"
	@echo "  make clean    Stop containers and remove volumes"
	@echo "  make logs     Follow live container logs"
	@echo ""

dev:
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

prod:
	docker compose up --build -d

test:
	npm test

test-coverage:
	npm run test:coverage

lint:
	npm run lint

build:
	docker build -t deployflow .

clean:
	docker compose down -v --remove-orphans
	@echo "✨ All containers and volumes removed"

logs:
	docker compose logs -f
