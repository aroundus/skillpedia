<!-- This file is a translation of README.ko.md (source of truth). -->

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./public/images/hero-dark.jpg" />
  <img alt="Skillpedia hero" src="./public/images/hero-light.jpg" width="100%" />
</picture>

# Skillpedia

[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Deployed on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com)

</div>

## Overview

Skillpedia reads skill documents authored by engineers so that both people and AI agents can find the exact, verified usage instructions for a tool. It fetches `SKILL.md` files from a curated list of GitHub repositories through the GitHub App API and renders them as structured pages.

> "For an AI agent to use a tool correctly, it needs a verified guide written by an engineer. Skillpedia is the most efficient channel for delivering that guide."

## Tech stack

| Category             | Technology           |
| -------------------- | -------------------- |
| Language             | TypeScript           |
| Framework            | Next.js (App Router) |
| UI library           | GitHub Primer        |
| Styling              | CSS Modules (SCSS)   |
| Internationalization | next-intl            |
| API client           | Octokit (GitHub App) |

## Project structure

Skillpedia follows the Feature-Sliced Design (FSD) architecture for scalability and maintainability. To avoid conflicts with the Next.js App Router, routes live in the root `app` folder, and the FSD `app` and `pages` layers are named `_app` and `_pages`.

UI and logic used by a single page live in the `ui` and `lib` segments of that page slice. For the detailed rules, see [FSD architecture](./FSD_ARCHITECTURE.md) (Korean).

```text
app/            # Next.js routes
proxy.ts        # Locale routing middleware
src/
├── _app/       # Layouts, API route handlers, theme provider, global styles
├── _pages/     # Pages and page-only UI/logic (home, owner-repo-slug)
├── features/   # Features shared across screens (event-tracker, repository-markdown)
└── shared/     # GitHub queries, i18n, shared styles and UI
```

Define the list of source repositories in `repositories.yaml`. In production, inject the list through the `REPOSITORIES` GitHub Actions variable.

## Getting started

For more information, see [Installing on your own infrastructure](./INSTALLATION.md).

### Prerequisites

Install the Node.js version pinned in `.nvmrc`.

```shell
nvm install
```

### Install dependencies

```shell
npm install
```

### Environment variables

Copy `.env.local.example` to `.env.local` and fill in the GitHub App credentials.

```properties
APP_ID=
APP_PRIVATE_KEY=
```

### Run

```shell
npm run dev
```

The app runs at `http://localhost:3000`.

## Build

```shell
npm run build
```
