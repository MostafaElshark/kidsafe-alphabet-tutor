.PHONY: install dev build start test clean docker-build docker-run docker-compose-up docker-compose-down setup

install:
	npm install

dev:
	npm run dev

build:
	npm run build

start:
	npm run start

test:
	npm test

clean:
	rm -rf .next node_modules

docker-build:
	docker build -t kidsafe-tutor .

docker-run:
	docker run -p 3000:3000 -e NODE_ENV=production kidsafe-tutor

docker-compose-up:
	docker-compose up -d

docker-compose-down:
	docker-compose down

setup: install
	cp .env.example .env.local || true
	@echo "Setup complete! Run 'make dev' to start development server"