// Content for the site. Edit here; app.js renders it.

const PROJECTS = [
  {
    id: "ask-pune", title: "Ask Pune Inc.", flagship: true,
    summary: "A GenAI assistant that answers questions from the annual reports of Pune’s listed companies, with tested accuracy.",
    data: "Annual reports filed on NSE / BSE",
    skills: ["GenAI & LLMs", "Python"],
    skillText: "LLMs, retrieval, evaluation",
    roles: "AI / Data Science trainee",
    firms: "All 20 firms",
    plan: ["Collect annual reports of 10–15 Pune-headquartered listed firms", "Build retrieval and cited answers", "Test on 100 questions with known answers", "Web demo, 2-page brief, 3-minute video"]
  },
  {
    id: "macro", title: "Macro-Risk Monitor",
    summary: "A monthly India risk score and nowcast built from RBI, MOSPI and market data, shown as a live dashboard.",
    data: "RBI DBIE, MOSPI, NSE",
    skills: ["Forecasting", "Dashboards", "Economics"],
    skillText: "Time series, nowcasting, Power BI",
    roles: "Risk / credit analyst",
    firms: "Citi, Bajaj Finance, Bigbucks",
    plan: ["Pick 15–20 indicators and pull their history", "Build the risk index and nowcast model", "Back-test against past stress periods", "Publish the dashboard with a monthly note"]
  },
  {
    id: "mobility", title: "Pune Mobility Dashboard",
    summary: "Metro and bus ridership patterns, and gaps in getting to and from stations, from public transit data.",
    data: "Maha Metro and PMPML public data",
    skills: ["Geospatial", "Dashboards", "SQL"],
    skillText: "Geospatial analysis, SQL, dashboards",
    roles: "Business / operations analyst",
    firms: "Maha Metro, Pune Smart City, KPIT",
    plan: ["Collect station, route and ridership data", "Map bus stops within walking distance of stations", "Find poorly connected stations", "Publish the dashboard and a policy brief"]
  },
  {
    id: "ev", title: "EV Adoption Tracker",
    summary: "EV registrations by state and vehicle type from the government’s Vahan dashboard, with a 12-month forecast.",
    data: "Vahan registration dashboard",
    skills: ["Forecasting", "Python"],
    skillText: "Forecasting, data collection, Python",
    roles: "Market / product analyst",
    firms: "KPIT, Kirloskar Oil Engines, Thermax",
    plan: ["Collect monthly registrations by state and segment", "Explain adoption with prices, subsidies and charging data", "Forecast 12 months ahead", "Publish the tracker with a monthly update"]
  },
  {
    id: "food", title: "Pune Food-Price Tracker",
    summary: "Official daily retail prices of essential foods in Pune, with an inflation nowcast and festival effects.",
    data: "Dept. of Consumer Affairs daily retail prices",
    skills: ["Economics", "Forecasting"],
    skillText: "Price indices, econometrics",
    roles: "Market research analyst",
    firms: "NielsenIQ, Chitale Bandhu, FirstCry",
    plan: ["Collect daily prices for Pune and comparison cities", "Build a Pune food-price index", "Model festival and monsoon effects", "Publish a weekly price brief"]
  },
  {
    id: "energy", title: "Energy Scenario Model",
    summary: "Scenarios to 2030 for ethanol blending, feedstock prices and renewable capacity.",
    data: "PPAC, MNRE, CEA",
    skills: ["Economics", "Python"],
    skillText: "Scenario modelling, policy economics",
    roles: "Research / strategy analyst",
    firms: "Praj Industries, Suzlon, Thermax",
    plan: ["Collect blending, feedstock and capacity data", "Build a scenario model with adjustable assumptions", "Run base, fast and slow transition cases", "Publish an interactive scenario explorer"]
  }
];

const FIRMS = [
  ["Citi (Pune)", "Banking / analytics", "A", "", "Macro-risk early-warning dashboard from RBI, MOSPI and market indicators"],
  ["NielsenIQ (Pune)", "Market research", "A", "", "Quick-commerce price and discount tracker for FMCG categories"],
  ["Marketysers Global Consulting", "Market research consulting", "A", "", "Automated market-sizing pipeline in Python and SQL"],
  ["Suzlon Energy", "Renewable energy", "A", "", "Wind generation forecasting from weather data"],
  ["Kirtane & Pandit LLP", "Audit", "A", "", "Audit analytics kit: Benford’s-law and anomaly tests on journal entries"],
  ["Bigbucks Financial Services", "Wealth / broking", "A", "", "Client segmentation and mutual-fund recommendation dashboard"],
  ["MCCIA", "Industry body", "A", "", "Pune MSME business-confidence survey dashboard"],
  ["World Trade Center Pune", "Trade promotion", "A", "", "Export-opportunity dashboard for Pune district"],
  ["Maha Metro (Pune)", "Urban transport", "A", "", "Ridership and first/last-mile demand analysis"],
  ["Praj Industries", "Bio-energy", "B", "", "Ethanol and SAF demand scenarios"],
  ["Chitale Bandhu", "Food retail", "B", "", "Product-by-outlet demand forecasting with festival effects"],
  ["Bajaj Finance", "NBFC", "B", "", "Early warning of EMI default on an anonymised sample"],
  ["Bajaj Allianz General Insurance", "Insurance", "B", "", "Motor-claims severity model and fraud flags"],
  ["Thermax", "Energy engineering", "B", "", "Spare-parts demand forecasting"],
  ["Forbes Marshall", "Industrial engineering", "B", "", "Text analytics on service tickets"],
  ["FirstCry", "E-commerce", "B", "", "Customer cohort and retention analysis"],
  ["Kirloskar Oil Engines", "Engines / gensets", "B", "", "What drives genset demand: outages and infrastructure data"],
  ["KPIT Technologies", "Auto software / EV", "B", "", "EV adoption analytics from Vahan data"],
  ["Pune Smart City / PMC", "Civic body", "C", "", "Ward-level civic-complaints dashboard from open data"],
  ["ZS Associates (Pune)", "Analytics consulting", "C", "", "Sponsored case challenge on public pharma-sales data"]
].map(([name, sector, tier, link, project]) => ({ name, sector, tier, link, project }));

const TIERS = { A: "Tier A · first wave", B: "Tier B · second wave", C: "Tier C · special route" };

const TIMELINE = [
  { start: "2026-12-02", end: "2026-12-11", when: "2–11 Dec", showcase: "Form 6 teams, assign mentors, confirm data sources", live: "Phone and email the 9 Tier A firms" },
  { start: "2026-12-14", end: "2026-12-18", when: "14–18 Dec", showcase: "Build starts", live: "Alumni introductions; pitch the 11 new firms" },
  { start: "2027-01-04", end: "2027-01-16", when: "4–16 Jan", showcase: "Mid-build review", live: "Follow-ups, scoping calls, NDAs, kick-off" },
  { start: "2027-01-31", end: "2027-01-31", when: "31 Jan", showcase: "All 6 projects published online", live: "Weekly check-ins with firms" },
  { start: "2027-02-10", end: "2027-02-20", when: "Mid-Feb", showcase: "Demo Day at SSE", live: "Mid-project review with firms" },
  { start: "2027-03-20", end: "2027-03-31", when: "Late Mar", showcase: "Projects added to student CVs", live: "Final presentations; ask for interviews" },
  { start: "2027-04-28", end: "2027-05-15", when: "28 Apr – mid-May", showcase: "Summer internships begin (first-years)", live: "Final-years graduate with offers" }
];

const DECISIONS = [
  "Offer live projects free of cost, and let the Placement Cell sign firms’ NDAs",
  "Release 6 faculty mentors for about 2 hours a week, January to March",
  "Sign the outreach letter for new firms and public bodies (PMC, Pune Smart City)",
  "Approve a mid-February Demo Day at SSE, with a budget for the venue, refreshments and GenAI costs",
  "Give the projects a page on the SSE website and an official SSE GitHub account"
];

const FLAGSHIP_STEPS = [
  { wk: "Wk 1–2", title: "Collect", text: "Download the annual reports of 10–15 Pune-headquartered listed firms, e.g. Bajaj Finance, Thermax, Praj, KPIT, Kirloskar Oil Engines. Split them into searchable passages." },
  { wk: "Wk 3–4", title: "Build", text: "Build the pipeline: find the passages relevant to a question, then write an answer that cites its page." },
  { wk: "Wk 5", title: "Test", text: "Write 100 questions with known answers, measure accuracy and citation correctness, and publish the scores." },
  { wk: "Wk 6", title: "Show", text: "A web demo, a 2-page brief and a 3-minute video, ready for the Demo Day and for pitch emails." }
];
