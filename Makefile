.PHONY: setup check lint test

setup: .env.test

.env.test: .env.example
	cp .env.example .env.test

lint:
	node scripts/lint.js

test: .env.test
	node --env-file=.env.test --test test/

check: lint test
