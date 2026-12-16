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

The Bloom quiz posts signups to `/api/bloom-signup`, where they are stored in the operator CRM with source `bloom`. Configure `BLOOM_CRM_SYNC_TOKEN` as a server-side secret in both projects, using the same random value of at least 32 characters. In Bloom, also set the server-side `BLOOM_CRM_ENDPOINT` to `https://www.ingida.com/api/bloom-signup`. Never expose the sync token through a `VITE_` variable.

The rewards-site footer links to `https://bloom.ingida.com`. Add this custom domain to the existing Bloom deployment and configure its DNS as directed by the hosting provider; this keeps the Bloom app and its database intact.
