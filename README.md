# CS2Scout — CS2 Player Analytics & Role Classification

Full-stack web application built with **.NET 10** and **React** that analyzes Counter-Strike 2 player statistics and recent match history via the external FACEIT Data API, classifying tactical player roles using a statistical Z-Score model.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b48f0240-79d8-4fa9-90eb-58c2ef7e4560" />



<img width="1868" height="912" alt="CS2Scout Dashboard" src="[https://github.com/user-attachments/assets/83bfc1ec-5592-429e-9a86-d26a58ce35bd](https://github.com/user-attachments/assets/83bfc1ec-5592-429e-9a86-d26a58ce35bd)" />

### Quick Start (Live Demo)
1. Open the [Live Demo](https://cs2scoutgg.vercel.app) *(note: the first request may take a few seconds if the Azure App Service instance is waking up from a cold start)*.
2. Click any of the **Try Pros** quick-select buttons in the header (**FalleN**, **KSCERATO**, **yuurih**, **YEKINDAR**, **molodoy**) for an instant 1-click demo, or enter any valid **FACEIT CS2 nickname** in the search bar and click **Search**.
3. Explore the player's **Last 10 Matches**, profile overview (avatar, ELO, Level, recent form), **Assigned Role** breakdown with fit score, and 9 core lifetime metrics.

---

## Tech Stack & Infrastructure

- **Backend:** C#, .NET 10, ASP.NET Core Web API, `IMemoryCache`
- **Frontend:** React 19, Vite, Tailwind CSS v4
- **Testing:** xUnit (parameterized unit tests for role classification logic)
- **Cloud & CI/CD:** Microsoft Azure App Service (Backend), Vercel (Frontend), GitHub Actions

---

## Architecture & Deployment Flow

The project follows a decoupled client-server architecture with parallel external API aggregation and automated CI/CD pipelines:

```text
[ React SPA (Vercel) ]
         │  HTTPS / REST API
         ▼
[ .NET 10 Web API (Azure App Service) ]
         ├──► [ IMemoryCache ] (In-memory response caching — 10 min TTL)
         ├──► [ PlayerRoleService ] (Z-Score + Sigmoid classification)
         └──► [ External FACEIT Data API ]
                   ├──► Player Profile (Avatar, ELO, Level, Country)
                   ├──► Lifetime CS2 Stats ──┐ (Fetched concurrently
                   └──► Last 10 Matches    ──┘  via Task.WhenAll)
```

- **Continuous Integration & Deployment:** Pushing changes to the `main` branch triggers a **GitHub Actions** workflow that builds the .NET solution, executes the **xUnit** test suite as a quality gate, and deploys the verified package directly to **Microsoft Azure App Service**, while **Vercel** automatically builds and deploys the React frontend.

---

## Key Engineering Highlights

### 1. Statistical Role Classification (`PlayerRoleService`)
Instead of relying on rigid, hardcoded stat thresholds, player role affinity (*AWPer*, *Entry Fragger*, *Star Rifler*, *Clutcher*, *Utility Support*, or *All-Rounder*) is calculated using **Z-Score standardization** against empirical FACEIT population medians and standard deviations, normalized via a **Sigmoid function** into a 0–100 Role Fit score.

### 2. Parallel Data Aggregation (`Task.WhenAll`)
Once a player's FACEIT profile is resolved, lifetime CS2 statistics and the **Last 10 Matches** history (map, score, win/loss outcome, K/D/A, K/D ratio, ADR) are fetched concurrently using `Task.WhenAll` to minimize total response latency.

### 3. Server-Side Caching (`IMemoryCache`)
Aggregated player responses are cached in memory on the backend with normalized lookup keys (10-minute expiration) to deliver near-instant repeat lookups—especially for featured pro players—and protect against third-party API rate limits.

### 4. Automated Unit Testing (`CS2Scout.Tests`)
Core domain and statistical classification logic is covered by **xUnit** unit tests (`[Theory]` / `[InlineData]`) verifying expected role outputs across distinct player archetypes and edge cases, enforced automatically in CI/CD before deployment.

### 5. Responsive Dashboard UX
Built with a responsive 3-column layout featuring an always-visible skeleton/empty dashboard state on initial load, one-click **Try Pros** presets in the header, and mobile-friendly breakpoints across desktop, tablet, and phone viewports.

---

## Local Development Setup

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18+)
- A valid **FACEIT Data API Key**

### 1. Backend (.NET 10 Web API)
```bash
git clone https://github.com/OskarJaszczor/CS2Scout.git
cd CS2Scout

# Configure your FACEIT API key securely using .NET User Secrets
dotnet user-secrets init
dotnet user-secrets set "Faceit:ApiKey" "YOUR_FACEIT_API_KEY"

# Run unit tests
dotnet test CS2Scout.Tests/CS2Scout.Tests.csproj

# Run the API (default HTTPS port: 7007)
dotnet run
```

### 2. Frontend (React)
```bash
cd client
npm install
npm run dev
```

*(Note: By default, the frontend connects to `https://localhost:7007` or the URL specified in `VITE_API_URL`.)*

---

## Planned Improvements
- **1v1 Player Comparison:** Side-by-side comparison mode fetching two players in parallel and highlighting metric advantages.
- **API Rate Limiting:** Built-in ASP.NET Core rate limiting middleware to protect backend resources and FACEIT API quotas under higher traffic.
- **Search History Persistence:** Lightweight relational storage (`EF Core` + `SQLite`) to track recent player lookups and ELO snapshots over time.
