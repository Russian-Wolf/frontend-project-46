install:
	npm ci

gendiff:
	gendiff __fixtures__\file1.json __fixtures__\file2.json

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
