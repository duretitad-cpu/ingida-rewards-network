# ingida Website

Please review the attached prototypes for a loyalty network including User App, the Merchant Dashboard and Admin centers. I want to design a simple yet chic website that will have links to all of these but also just a direct explanation to what this is? I have a domain and Wordpress, so make this something I can easily transfer. Design a good and sharp website, With an Amharic lanugeg option, also add a waitlist section and anything esle that is lux and assessable to Ethiopian Youth

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ingidabet.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3addcce8-6ef7-43ec-a199-124a19f9f878).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Bloom CRM integration

The Bloom quiz submits signups to the Rewards app's `/api/bloom-signup` intake endpoint. The endpoint validates the contact details and stores them in the operator CRM with source `bloom`; no separate CRM service or shared token is required.

The rewards-site footer links to `https://bloom.ingida.com`. Add this custom domain to the existing Bloom deployment and configure its DNS as directed by the hosting provider; this keeps the Bloom app and its database intact.
