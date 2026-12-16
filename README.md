# CS2Scout — CS2 Player Analytics & Role Classification

Full-stack web application built with **.NET 10** and **React** that analyzes Counter-Strike 2 player statistics via the external FACEIT Data API and classifies player roles using a statistical Z-Score model.

🔗 **Live Demo:** [https://cs2scoutgg.vercel.app](https://cs2scoutgg.vercel.app)

<img width="1868" height="912" alt="image" src="https://github.com/user-attachments/assets/83bfc1ec-5592-429e-9a86-d26a58ce35bd" />

### Quick Start (Live Demo)
1. Open the [Live Demo](https://cs2scoutgg.vercel.app) *(note: the first request may take a few seconds if the Azure App Service instance is waking up from a cold start)*.
2. Enter a valid **FACEIT CS2 nickname** in the search bar and click **Szukaj** to fetch lifetime statistics and classify the player's role.
3. **Sample nicknames to try:** `qitsu`,`flnJESUS`, `KSCERATO`, `yuurih`, `YEKINDAR`, `molodoy-`

---

## Tech Stack & Infrastructure

* **Backend:** C#, .NET 10, ASP.NET Core Web API, `IMemoryCache`
* **Frontend:** React, Vite, Tailwind CSS
* **Testing:** xUnit (parameterized unit tests for role classification logic)
* **Cloud & CI/CD:** Microsoft Azure App Service (Backend), Vercel (Frontend), GitHub Actions

---

## Architecture & Deployment Flow

The project follows a decoupled client-server architecture with automated CI/CD pipelines:

```text
[ React SPA (Vercel) ]
         │  HTTPS / REST API
         ▼
[ .NET 10 Web API (Azure App Service) ]
         ├──► [ IMemoryCache ] (In-memory response caching)
         ├──► [ PlayerRoleService ] (Z-Score + Sigmoid classification)
         └──► [ External FACEIT Data API ]
```

* **Continuous Integration & Deployment:** Pushing changes to the `main` branch triggers a **GitHub Actions** workflow that builds the .NET solution, executes the **xUnit** test suite as a quality gate, and deploys the verified package directly to **Microsoft Azure App Service**, while **Vercel** automatically builds and deploys the React frontend.

---

## Key Engineering Highlights

### 1. Statistical Role Classification (`PlayerRoleService`)
Instead of relying on rigid, hardcoded stat thresholds, player role affinity (*AWPer*, *Entry Fragger*, *Star Rifler*, *Clutcher*, *Utility Support*, or *All-Rounder*) is calculated using **Z-Score standardization** against empirical FACEIT population medians and standard deviations, normalized via a **Sigmoid function**.

### 2. Server-Side Caching (`IMemoryCache`)
External API calls to FACEIT are cached in memory on the backend with normalized lookup keys to minimize response latency and protect against third-party API rate limits.

### 3. Automated Unit Testing (`CS2Scout.Tests`)
Core domain and statistical classification logic is covered by **xUnit** unit tests (`[Theory]` / `[InlineData]`) verifying expected role outputs across distinct player archetypes and edge cases, enforced automatically in CI/CD before deployment.

---

## Local Development Setup

### Prerequisites
* [.NET 10 SDK](https://dotnet.microsoft.com/download)
* [Node.js](https://nodejs.org/) (v18+)
* A valid **FACEIT Data API Key**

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
* **1v1 Player Comparison:** Parallel data fetching for two players simultaneously using `Task.WhenAll`.
* **Search History Persistence:** Lightweight relational storage (`EF Core` + `SQLite`) to track recent player lookups and ELO snapshots.
