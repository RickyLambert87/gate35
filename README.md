# Gate 35

> **Live Interactive Preview:** **[Open Gate 35 → https://rickylambert87.github.io/gate35/](https://rickylambert87.github.io/gate35/)**
>
> Explore the Home screening feed, Watch page, Gate 35 Studio, Channel archive, and responsive mobile layout straight in your browser — no login or API keys required.

![Gate 35 — 35mm Screening Room Home Feed](docs/screenshots/gate35-home-desktop.png)

**Gate 35** is a full-stack independent video-streaming platform and creator editing bay (**Gate 35 Studio**), styled as a warm 35mm cinema screening room.

- **Direct Portfolio / Live Preview URL:** https://rickylambert87.github.io/gate35/ *(hosted on GitHub Pages from `docs/index.html`)*
- **Full-Stack Live App:** Deploy this repository on **Vercel** with the `.env.local` keys below for live Neon PostgreSQL, Clerk auth, Mux streaming, UploadThing uploads, and Upstash workflows.

Built with **Next.js 15**, **React 19**, **tRPC**, **PostgreSQL (Neon + Drizzle ORM)**, **Clerk**, **Mux**, **UploadThing**, **Upstash**, and **OpenAI**.

---

## What Gate 35 Is For

Gate 35 brings together a calm, cinema-first viewing space and a practical publishing studio in one web app:

### Viewing, Discovery & Watch Page
- **Curated Screening Feed:** Opens with an asymmetric **Featured Screening** lead above an archive grid, plus **Trending** and **Subscribed** feeds, 14 video categories, live search, watch history, liked reels, and custom playlists.
- **Screening Room Watch Page:** Streams video with auto-generated English captions via **Mux**, paired with expandable **Programme Notes**, likes/dislikes, channel subscriptions, nested discussion comments, and an **Up Next** queue.
- **Channel Archives:** Dedicated filmmaker pages with customisable banners, subscriber counts, and channel reel archives.

![Gate 35 — Screening Room Watch Page, Programme Notes, and Up Next Queue](docs/screenshots/gate35-watch-desktop.png)

### Gate 35 Studio (`/studio`)
- **Creator Editing Bay:** Upload raw videos directly to Mux, monitor live encoding and subtitle statuses (`Ready`, `Encoding`, `Errored`), manage `Public` or `Private` visibility, upload custom thumbnails or channel banners, and optionally trigger AI helpers to draft titles, programme notes (`gpt-4o`), and custom thumbnails (`dall-e-3`).

![Gate 35 Studio — Editing Bay Content Ledger and Mux Tally Statuses](docs/screenshots/gate35-studio-desktop.png)

### Built for Mobile Too
- **Responsive down to `390px`:** Collapsible navigation drawer, slide-down search bar, stacked Studio cards, and comfortable tap targets across phones, tablets, and desktops.

<p align="center">
  <img src="docs/screenshots/gate35-home-mobile.png" alt="Gate 35 — Mobile Screening Room View (390px)" width="300" />
</p>

---

## What `.env.local` Is and Why It Matters

An **environment file** (`.env.local`) is a private text file on your computer that stores your secret API keys and database address so the app can talk to external services (Neon, Clerk, Mux, etc.) without putting secrets inside your source code.

- **Exact file name:** It **must** be named `.env.local` in the root of this project folder. Both Next.js and `drizzle.config.ts` specifically read `.env.local`.
- **Keep it private:** `.env*.local` is already listed in `.gitignore` so Git will not track it. Never share `.env.local`, paste real keys into chat, or commit keys to GitHub.

### Necessary vs Optional Services

You do not have to set up paid AI features just to run the app:

| Level | Services Needed | What Works |
| :--- | :--- | :--- |
| **Minimum to load pages** | **Neon** + **Clerk** | Homepage, feeds, categories, and layouts load at `http://localhost:3000`. |
| **Full app (free tiers)** | Add **ngrok**, **Upstash Redis**, **Mux**, and **UploadThing** | Signing in (user sync), commenting, liking, playlists, video uploads, streaming, captions, and custom thumbnails/banners. |
| **Optional (paid credits)** | Add **Upstash QStash** + **OpenAI** | The **AI Title**, **AI Notes**, and **AI-generated frame** buttons inside Gate 35 Studio. Everything else works without these. |

---

## Step 0: Create Your `.env.local` File

1. Open your **Code Editor** (such as VS Code or Antigravity) in this project folder.
2. In the top-level project folder (the same folder as `package.json`), create a new file named exactly:
   `.env.local`
3. Copy and paste the full template below into `.env.local` and save the file. You will fill in each blank value step by step using the guide underneath.

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000

DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
CLERK_SIGNING_SECRET=

MUX_TOKEN_ID=
MUX_TOKEN_SECRET=
MUX_WEBHOOK_SECRET=

UPLOADTHING_TOKEN=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

QSTASH_TOKEN=
QSTASH_CURRENT_SIGNING_KEY=
QSTASH_NEXT_SIGNING_KEY=
UPSTASH_WORKFLOW_URL=

OPENAI_API_KEY=
```

*(Leave the four `NEXT_PUBLIC_CLERK_SIGN_...` lines and `NEXT_PUBLIC_APP_URL=http://localhost:3000` exactly as written above.)*

---

## Services Overview (Recommended Setup Order)

Setting up **ngrok first** saves time because later steps ask for your public tunnel address.

| Order | Service | Plain-English Role | Free Tier? | `.env.local` Keys You Will Add |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **ngrok** | Gives `localhost:3000` a fixed public `https://` web address so external webhooks can reach your Mac. | Yes (1 free static domain) | Used in `package.json`, webhooks, and `UPSTASH_WORKFLOW_URL` |
| 2 | **Neon** | Hosts your PostgreSQL database in the cloud. | Yes | `DATABASE_URL` |
| 3 | **Clerk** | Handles sign-in, sign-up, and syncing new users into PostgreSQL. | Yes | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_SIGNING_SECRET` |
| 4 | **Mux** | Stores, encodes, and streams video files, and generates English captions. | Yes (dev/test tier) | `MUX_TOKEN_ID`, `MUX_TOKEN_SECRET`, `MUX_WEBHOOK_SECRET` |
| 5 | **UploadThing** | Stores uploaded images (custom thumbnails and channel banners). | Yes | `UPLOADTHING_TOKEN` |
| 6 | **Upstash** | Rate-limits signed-in API requests (Redis) and runs background AI jobs (QStash / Workflow). | Yes | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `QSTASH_TOKEN`, `QSTASH_CURRENT_SIGNING_KEY`, `QSTASH_NEXT_SIGNING_KEY`, `UPSTASH_WORKFLOW_URL` |
| 7 | **OpenAI** *(Optional)* | Generates AI titles, programme notes, and thumbnails in Studio. | Paid prepaid credits (usually $5 min; separate from ChatGPT Plus) | `OPENAI_API_KEY` |

---

## Step-by-Step: Where to Find Every `.env.local` Key

### Step 1: ngrok (Local Tunnel for Webhooks & Workflows)

**Why you need this:** Cloud services like Clerk, Mux, and Upstash cannot send automatic updates directly to `http://localhost:3000` on your computer. **ngrok** creates a stable `https://` bridge straight to your local app while you develop.

1. **Browser:** Go to [https://dashboard.ngrok.com/](https://dashboard.ngrok.com/) and create a free account (or sign in).
2. **Browser:** In the left sidebar, click **Your Authtoken** and copy your token.
3. **Browser:** In the left sidebar, open **Domains** (under **Cloud Edge** or **Universal Gateway**) and claim your free static domain (for example `your-name.ngrok-free.dev`). Write this domain down.
4. **Terminal:** Install ngrok on macOS via Homebrew:

```bash
brew install ngrok
```

Installs the `ngrok` command-line tool on your Mac.

5. **Terminal:** Connect ngrok to your account (replace `YOUR_AUTHTOKEN` with your copied token):

```bash
ngrok config add-authtoken YOUR_AUTHTOKEN
```

Saves your personal ngrok token locally so your Mac can open tunnels under your account.

6. **Code Editor:** Open `package.json`, find line 7 (`"dev:webhook"`), and replace the placeholder domain (`evolved-humbly-gopher.ngrok-free.app`) with **your own static domain** from step 3:
   `"dev:webhook": "ngrok http --url=your-domain.ngrok-free.dev 3000"`
   Without changing this, `dev:webhook` will fail because that domain belongs to another account.

---

### Step 2: Neon (PostgreSQL Database)

**Key to add:** `DATABASE_URL`

1. **Browser:** Go to [https://console.neon.tech/](https://console.neon.tech/) and sign in (or create a free account).
2. Click **Create a project**, name it `gate35`, choose a region near you, and click **Create project**.
3. On your project dashboard, click the **Connect** button.
4. Confirm **Connection pooling** is switched **ON** (recommended for Next.js; the address will contain `-pooler`).
5. Copy the PostgreSQL connection string (it starts with `postgresql://`).
6. **Code Editor:** Open `.env.local` and paste it right after `DATABASE_URL=`.

---

### Step 3: Clerk (Authentication Keys)

**Keys to add now:** `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`  
*(You will add `CLERK_SIGNING_SECRET` in the Webhooks section below.)*

1. **Browser:** Go to [https://dashboard.clerk.com/](https://dashboard.clerk.com/) and sign in (or create a free account).
2. Click **Create application**, name it `Gate 35`, pick the sign-in methods you want (for example **Email** and/or **Google**), and click **Create application**.
3. In the left sidebar (under **Configure**), click **API Keys**.
4. Select **Next.js** from the framework dropdown.
5. Copy the **Publishable Key** (starts with `pk_test_...`) and paste it into `.env.local` next to `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=`.
6. Copy the **Secret Key** (starts with `sk_test_...`) and paste it into `.env.local` next to `CLERK_SECRET_KEY=`.
7. Double-check these four lines are already filled in inside `.env.local`:
   - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
   - `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/`

---

### Step 4: Mux (Video Hosting, Streaming & Captions)

**Keys to add now:** `MUX_TOKEN_ID` and `MUX_TOKEN_SECRET`  
*(You will add `MUX_WEBHOOK_SECRET` in the Webhooks section below.)*

1. **Browser:** Go to [https://dashboard.mux.com/](https://dashboard.mux.com/) and sign in (or create an account).
2. Make sure the environment selector near the top-left says **Development**.
3. In the bottom-left sidebar, click **Settings**, then click **Access Tokens**.
4. Click **Generate new token**.
5. Under permissions, tick **Mux Video** with both **Read** and **Write** permissions.
6. Name the token (for example `Gate 35 Dev`) and click **Generate token**.
7. Copy the **Access Token ID** immediately and paste it into `.env.local` next to `MUX_TOKEN_ID=`.
8. Copy the **Secret Key** immediately and paste it into `.env.local` next to `MUX_TOKEN_SECRET=`.  
   *(Mux only displays the secret once — if you close the pop-up before copying, generate a fresh token.)*

---

### Step 5: UploadThing (Thumbnails & Channel Banners)

**Key to add:** `UPLOADTHING_TOKEN`

Gate 35 uses **UploadThing v7**, which requires one single `UPLOADTHING_TOKEN` (older two-key setups using `UPLOADTHING_SECRET` and `UPLOADTHING_APP_ID` will not work).

1. **Browser:** Go to [https://uploadthing.com/dashboard](https://uploadthing.com/dashboard) and sign in (usually with GitHub).
2. Click **Create a new app**, name it `Gate 35`, and create it.
3. Open your new app and click **API Keys** in the left sidebar.
4. Make sure the **V7** tab is selected (if shown) and copy the `UPLOADTHING_TOKEN` value (a long string usually starting with `eyJ...`).
5. **Code Editor:** Paste it into `.env.local` next to `UPLOADTHING_TOKEN=`.

---

### Step 6: Upstash (Redis Rate Limiting & QStash AI Workflows)

**Keys to add:** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `QSTASH_TOKEN`, `QSTASH_CURRENT_SIGNING_KEY`, `QSTASH_NEXT_SIGNING_KEY`, `UPSTASH_WORKFLOW_URL`

#### Part A: Upstash Redis (Required for Signed-In Actions)

1. **Browser:** Go to [https://console.upstash.com/](https://console.upstash.com/) and sign in (or create a free account).
2. Click the **Redis** tab at the top, then click **Create Database**.
3. Name it `gate35-ratelimit`, pick a region close to you, and click **Create**.
4. On the database **Details** page, scroll to **REST API** (switch to the `.env` view if shown).
5. Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` into `.env.local`.

#### Part B: Upstash QStash & Workflow (Needed Only for AI Studio Buttons)

1. **Browser:** Still in [https://console.upstash.com/](https://console.upstash.com/), click the **QStash** tab at the top.
2. Open the **Details** or **Request Builder / Quickstart** section (switch to `.env` view if shown).
3. Copy these three values into `.env.local`:
   - `QSTASH_TOKEN`
   - `QSTASH_CURRENT_SIGNING_KEY`
   - `QSTASH_NEXT_SIGNING_KEY`
4. **Code Editor:** Paste your full ngrok HTTPS URL from Step 1 next to `UPSTASH_WORKFLOW_URL=` with **no trailing slash**, for example:
   `UPSTASH_WORKFLOW_URL=https://your-domain.ngrok-free.dev`

---

### Step 7: OpenAI *(Optional — AI Studio Helpers Only)*

**Key to add:** `OPENAI_API_KEY`

> **Cost note:** OpenAI API billing uses prepaid credits on the OpenAI Platform — it is **separate** from a ChatGPT Plus subscription. Gate 35 only calls OpenAI when you click the **AI Title**, **AI Notes**, or **AI-generated frame** buttons inside Studio. If you leave `OPENAI_API_KEY=` blank, the rest of Gate 35 still works normally.

1. **Browser:** Go to [https://platform.openai.com/](https://platform.openai.com/) and sign in (or sign up).
2. Open **Settings** (gear icon) → **Billing**, add a payment method, and load a small starter balance (typically $5 minimum). Turn off auto-reload if you want a strict spending limit.
3. Open **API Keys** (under **Dashboard** or **Settings** → **API Keys**) and click **+ Create new secret key**.
4. Name it `Gate 35` and click **Create secret key**.
5. Copy the key immediately (starts with `sk-...`) and paste it into `.env.local` next to `OPENAI_API_KEY=`.

---

## Step-by-Step: Setting Up Webhooks

**What is a webhook?** A webhook is an automatic notification sent by a cloud service (like Clerk or Mux) to your app whenever an event happens — such as someone creating an account or a video finishing encoding. A **signing secret** proves the message genuinely came from that service.

| Service | App Endpoint | Manual Dashboard Setup? | `.env.local` Variable |
| :--- | :--- | :--- | :--- |
| **Clerk** | `/api/users/webhook` | **Yes** (Webhook 1 below) | `CLERK_SIGNING_SECRET` |
| **Mux** | `/api/videos/webhook` | **Yes** (Webhook 2 below) | `MUX_WEBHOOK_SECRET` |
| **Upstash Workflow** | `/api/videos/workflows/title`<br>`/api/videos/workflows/description`<br>`/api/videos/workflows/thumbnail` | **No** (automatic via `UPSTASH_WORKFLOW_URL`) | `QSTASH_CURRENT_SIGNING_KEY`<br>`QSTASH_NEXT_SIGNING_KEY` |
| **UploadThing** | `/api/uploadthing` | **No** (handled by the SDK) | `UPLOADTHING_TOKEN` |

### Webhook 1: Clerk User Sync (`/api/users/webhook`)

**Why this matters:** When you sign up, this webhook creates your user row in PostgreSQL. Without it, logged-in pages (Studio, comments, likes, playlists) will return `UNAUTHORIZED`.

1. **Browser:** Open [https://dashboard.clerk.com/](https://dashboard.clerk.com/) and select your **Gate 35** application.
2. In the left sidebar (under **Configure**), click **Webhooks**, then click **Add Endpoint**.
3. In **Endpoint URL**, enter your ngrok URL followed by `/api/users/webhook`:
   `https://your-domain.ngrok-free.dev/api/users/webhook`
4. Under **Subscribe to events**, open **user** and tick **all three**:
   - `user.created`
   - `user.updated`
   - `user.deleted`
5. Click **Create**.
6. On the endpoint details page, reveal and copy the **Signing Secret** (starts with `whsec_...`).
7. **Code Editor:** Paste it into `.env.local` next to `CLERK_SIGNING_SECRET=` (check the exact spelling — `CLERK_SIGNING_SECRET`, not `CLERK_WEBHOOK_SECRET`).

### Webhook 2: Mux Video Processing (`/api/videos/webhook`)

**Why this matters:** After you upload a reel in Studio, Mux sends updates to this endpoint to mark the video `Ready`, save its duration and playback ID, copy thumbnails into UploadThing, and attach the English caption track.

1. **Browser:** Open [https://dashboard.mux.com/](https://dashboard.mux.com/) in the **same environment** (`Development`) where you created your Mux token.
2. In the bottom-left sidebar, click **Settings** → **Webhooks**, then click **Create new webhook**.
3. In **URL to notify**, enter your ngrok URL followed by `/api/videos/webhook`:
   `https://your-domain.ngrok-free.dev/api/videos/webhook`
4. Leave it on **all events** (default), or confirm at least these five events are selected:
   - `video.asset.created`
   - `video.asset.ready`
   - `video.asset.errored`
   - `video.asset.deleted`
   - `video.asset.track.ready`
5. Click **Create webhook**.
6. Next to your new webhook, click **Show Signing Secret** and copy it.
7. **Code Editor:** Paste it into `.env.local` next to `MUX_WEBHOOK_SECRET=`.

---

## Complete Environment Variables Reference

| Variable | Provider | Purpose in Codebase |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | App | Base URL for server-side tRPC and share links (`src/constants.ts`). |
| `DATABASE_URL` | Neon | PostgreSQL connection string for Drizzle (`src/db/index.ts`, `drizzle.config.ts`). |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk | Enables Clerk sign-in UI in the browser. |
| `CLERK_SECRET_KEY` | Clerk | Server key that verifies logged-in users (`src/middleware.ts`, `src/trpc/init.ts`). |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Clerk | Points Clerk to `/sign-in`. |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Clerk | Points Clerk to `/sign-up`. |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | Clerk | Redirects to `/` after sign-in. |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL` | Clerk | Redirects to `/` after sign-up. |
| `CLERK_SIGNING_SECRET` | Clerk | Verifies Clerk webhooks (`src/app/api/users/webhook/route.ts`). |
| `MUX_TOKEN_ID` | Mux | Public half of the Mux API key (`src/lib/mux.ts`). |
| `MUX_TOKEN_SECRET` | Mux | Private half of the Mux API key (`src/lib/mux.ts`). |
| `MUX_WEBHOOK_SECRET` | Mux | Verifies Mux webhooks (`src/app/api/videos/webhook/route.ts`). |
| `UPLOADTHING_TOKEN` | UploadThing | UploadThing v7 token for uploading and deleting images (`src/app/api/uploadthing/core.ts`). |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis | REST URL for rate-limiting (`src/lib/redis.ts`). |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis | Secret token for rate-limiting (`src/lib/redis.ts`). |
| `QSTASH_TOKEN` | Upstash QStash | Triggers background AI workflows (`src/lib/workflow.ts`). |
| `QSTASH_CURRENT_SIGNING_KEY` | Upstash QStash | Verifies incoming workflow requests from QStash. |
| `QSTASH_NEXT_SIGNING_KEY` | Upstash QStash | Backup QStash signing key for automatic rotation. |
| `UPSTASH_WORKFLOW_URL` | Upstash / App | Public `https://` base URL (no trailing slash) used by QStash callbacks (`src/modules/videos/server/procedures.ts`). |
| `OPENAI_API_KEY` | OpenAI | Authenticates `gpt-4o` and `dall-e-3` inside `/api/videos/workflows/*`. |

---

## Running Gate 35 Locally

Once `.env.local` is saved, open **Terminal** in this project folder and run each step in order.

### 1. Install Dependencies

```bash
bun install
```

Installs all packages from `package.json` using the locked versions in `bun.lockb`. *(Skip this if `node_modules` is already installed.)*

### 2. Push the Database Schema to Neon

```bash
bunx drizzle-kit push
```

Creates all PostgreSQL tables (`users`, `videos`, `categories`, `comments`, `playlists`, `subscriptions`, `video_views`, `video_reactions`, `comment_reactions`) in your Neon database using `DATABASE_URL` from `.env.local`.

### 3. Seed Starter Video Categories (Run Once)

```bash
bun run src/scripts/seed-categories.ts
```

Inserts the 14 default categories (`Film and animation`, `Music`, `Education`, etc.). Run this **once** — running it a second time will show a duplicate-key error because category names are unique.

### 4. Start Gate 35 and Your Webhook Tunnel

If you updated your ngrok domain inside `package.json`, start both together:

```bash
bun run dev:all
```

Launches the Next.js development server on port `3000` alongside your ngrok webhook tunnel.

If you prefer to run them separately without editing `package.json`:

- **Terminal Tab 1:**

```bash
bun run dev
```

Starts the local Next.js app at `http://localhost:3000`.

- **Terminal Tab 2** (replace `your-domain.ngrok-free.dev` with your ngrok domain):

```bash
ngrok http --url=your-domain.ngrok-free.dev 3000
```

Opens the public tunnel so Clerk, Mux, and Upstash webhooks can reach your local app.

### 5. Open Gate 35

Open your **Browser** and visit [http://localhost:3000](http://localhost:3000). Sign up for an account while both the app and ngrok are running so Clerk fires `/api/users/webhook` and creates your profile in Neon.

---

## Quick Troubleshooting

- **`UNAUTHORIZED` after signing in:** Your Clerk user was probably created before the Clerk webhook or ngrok was running. Delete that test user in **Clerk Dashboard → Users**, confirm ngrok + `bun run dev` are running, and sign up again.
- **Custom thumbnails or banners upload in UploadThing but never appear in the app locally:** Add this optional line to `.env.local` using your ngrok URL and restart the dev server:
  `UPLOADTHING_CALLBACK_URL=https://your-domain.ngrok-free.dev`
- **AI Title / AI Notes buttons are disabled in Studio:** Those buttons unlock once Mux finishes generating the English subtitle track (`video.asset.track.ready`). Wait a moment after uploading, or click **Revalidate** in the reel’s menu.
- **Deploying to production later:** Copy all `.env.local` variables into your hosting provider (such as Vercel) and update four URLs from localhost/ngrok to your live `https://` domain: `NEXT_PUBLIC_APP_URL`, `UPSTASH_WORKFLOW_URL`, your **Clerk** webhook endpoint (and new `CLERK_SIGNING_SECRET`), and your **Mux** Production webhook endpoint (and Production Mux keys).
