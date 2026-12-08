install:
	npm ci

help:
	gendiff -h

version:
	gendiff -V

link:
	npm link

publish:
	npm publish --dry-run

test:
	npm test
