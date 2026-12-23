# Full Stack open CI/CD

This repository is used for the CI/CD module of the Full Stack Open course

## Deployed application

[Pokedex on Render](https://fs-pokedex-3ttu.onrender.com/)

## Continuous integration and releases

Pull requests to `main` run lint, build, unit tests, E2E tests and a production smoke test. After successful checks, pushes to `main` trigger a Render deployment and semantic patch tagging. A commit containing `#skip` suppresses deployment and tagging without skipping the CI checks.

## Separate CI/CD project

[Authz Review Kit – isolated CI/CD course project](https://github.com/zechbirth/authz-review-kit-ci). The Python CLI is linted, tested, packaged, and released automatically through GitHub Releases.

The deployment pipeline also verifies the deployed commit and health endpoint before tagging; it sends Discord notifications for successful deployments and failures. A separate scheduled health-check workflow runs daily and can be triggered manually, including a simulated failure that leaves production unchanged.

## Commands

Start by running `npm install` inside the project folder

`npm start` to run the webpack dev server
`npm test` to run tests
`npm run eslint` to run eslint
`npm run build` to make a production build
`npm run start-prod` to run your production build
