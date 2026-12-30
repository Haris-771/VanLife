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
## About Scrimba

At Scrimba our goal is to create the best possible coding school at the cost of a gym membership! 💜
If we succeed with this, it will give anyone who wants to become a software developer a realistic shot at succeeding, regardless of where they live and the size of their wallets 🎉
The Fullstack Developer Path aims to teach you everything you need to become a Junior Developer, or you could go further with one of our advanced courses 🚀

- [Our courses](https://scrimba.com/courses)
- [The Frontend Career Path](https://scrimba.com/fullstack-path-c0fullstack)
- [Become a Scrimba Pro member](https://scrimba.com/pricing)

Happy Coding!