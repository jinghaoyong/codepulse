# Codepulse 
<!-- now is zenApp -->

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.6.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

to push code & deploy  to firebase : 
1> firebase login (for device which didn;t sign in yet)
2> firebase init , 
3> check outputpath : "/dist" in angular.json, jsut pass the value like '/dist' for public destination 🔜 for this section, self careful see which folder to be deloy, i mean sometime the main files will be stored at dist/browser, so that you need to change the "hosting": { "public": .... accordingl
3> ng build
4> firebase deploy



to push code to github : 
1: ng build --base-href "https://jinghaoyong.github.io/codepulse/"

2: ngh --dir dist/codepulse

3: go github and re-build it go click something like `deployed` and go click `refresh/ re-run`  something




## Vercel deployment and Firebase configuration

The default deployment branch is `master`. The Vercel build runs `npm run build`, which generates the Firebase web configuration used by the Angular app and its messaging service worker. Configure the variables listed in `.env.example` in Vercel Project Settings > Environment Variables and redeploy. Empty values or the literal string `null` are treated as missing: the site displays a setup message until Firebase is configured. Measurement ID and VAPID key are optional; messaging is skipped without a VAPID key. These variables are public Firebase Web SDK configuration, not private service account credentials. For local development, export the same variables before running `npm start` or `npm run build`. Add the deployment domain to Firebase Authentication's authorized domains if Google sign-in is enabled.
