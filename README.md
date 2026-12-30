# VanLife

A responsive React and Vite van-rental demo with Firebase/Firestore data and a MirageJS mock login endpoint.

## Getting started

```bash
npm install
npm start
```

## Firebase setup

Copy `.env.example` to `.env.local`, then add your Firebase web app configuration:

```bash
cp .env.example .env.local
```

Create a `vans` collection in Firestore. Each van document should contain:

- `name` (string)
- `price` (number)
- `description` (string)
- `imageUrl` (string)
- `type` (`simple`, `rugged`, or `luxury`)
- `hostId` (string)

Demo host access uses `hostId: "123"`. Configure Firestore Security Rules before deploying publicly.

The demo login credentials are `user@test.com` / `p123`.

`VITE_` values are included in the browser bundle and are not secrets. Never use service-account credentials or private keys in Vite environment variables. `.env.local` is ignored by Git.
