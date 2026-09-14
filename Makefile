# Это заготовка учебного проекта по чату: студент копирует её себе и дописывает.
# Зависимости ставит npm, с которым работает сам проект.

install:
	npm ci

build:
	rm -rf dist
	npm run build

start:
	make start-backend

start-backend:
	npx start-server -s ./dist

start-frontend:
	npm run dev

develop:
	make start-backend & make start-frontend

lint:
	npm run --silent lint
