# Medical Inventory Management and Patient Refill Reminder (PRR) System Using Data Mining Techniques (DMT)

An intelligent, data-driven, and automated healthcare management system designed to optimize pharmaceutical stock levels, predict drug shortages, and monitor patient medication adherence through automated refill reminders.

Built with the exact same technology stack and conventions as **E-Waste-Connect** (Node.js ES Modules + Express backend with JSON file persistence, React 19 + TypeScript + Vite frontend, modular components, and distinct standalone `.tsx` pages in `src/pages/`).

---

## 🏗️ Project Architecture & Methodology (Chapter 2 & Fig 2.1)

```mermaid
flowchart TD
    A["Data Collection"]
    B["Medical Inventory Details"]
    C["Patient Medication Details"]
    D["Data Preprocessing"]
    E["Data Cleaning and Validation"]
    F["Data Mining Techniques"]
    G["Decision Tree Classification"]
    H["Rule-Based Evaluation"]
    I["Inventory Analysis"]
    J["Patient Refill Analysis"]
    K["Low Stock and Expiry Alerts"]
    L["Patient Refill Reminders"]
    M["Dashboard and Reports"]

    A --> B
    A --> C
    B --> D
    C --> D
    D --> E
    E --> F
    F --> G
    F --> H
    G --> I
    H --> J
    I --> K
    J --> L
    K --> M
    L --> M
```

### Four-Phase Workflow:
1. **Input Phase**:
   - **Medical Inventory Details**: Medicine ID, Medicine Name, Available Quantity, Batch Number, Expiry Date, Supplier Details, Minimum Buffer Level, Unit Price.
   - **Patient Medication Details**: Patient ID, Patient Name, Prescribed Dosage, Quantity Dispensed, Remaining Units, Last Refill Date, Next Refill Milestone.
2. **Data Management Phase**:
   - Structured Medical Database storage with file persistence.
   - **Data Preprocessing**: Whitespace trimming, negative value rectification, duplicate purging, and ISO date standardization (`YYYY-MM-DD`). Data Quality Score tracking (upgraded from 62% raw to 99% sanitized).
3. **Data Mining Phase (DMT)**:
   - **Supervised Decision Tree Classification (ID3 / CART)**: Evaluates stock status (`ADEQUATE`, `LOW_STOCK`, `OUT_OF_STOCK`, `NEARING_EXPIRY`, `EXPIRED`, `RUNOUT_WARNING`) with confidence scores and decision node traces.
   - **Feature Selection & Importance**: Ranks attributes by Gini Impurity Gain (Stock Quantity 38%, Minimum Buffer 24%, Days to Expiry 19%, Consumption Rate 12%, Patient Adherence 7%).
   - **Rule-Based Evaluation Engine**: Deterministic rules governing expiration thresholds and refill overdue triggers.
4. **Output Phase**:
   - **Low Stock & Out of Stock Alerts**: Reorder purchase order requisitions.
   - **Expiry Notifications & Quarantine**: Shelf-life risk breakdown and quarantine protocols.
   - **Patient Refill Reminders (PRR)**: Automated SMS/WhatsApp/Email reminder alerts and refill dispensing.
   - **Centralized Clinical Dashboard & Reports**: CSV exports and print-ready compliance audits.

---

## 📂 Source Code Structure & Modular Pages

Every page in `src/pages` is implemented separately as an independent `.tsx` file:

```
PRR/
├── package.json                   # Root package with backend and frontend scripts
├── README.md                      # Complete system documentation
│
├── backend/                       # Node.js + Express REST API (type: "module")
│   ├── .env                       # Environment variables (PORT=5000)
│   ├── package.json
│   ├── server.js                  # Express API server & routes mounting
│   ├── data/
│   │   ├── store.js               # JSON store with default clinical seed datasets
│   │   └── db.json                # Persistent database file
│   ├── services/
│   │   ├── dataMiningService.js   # Decision Tree, Rule Engine, Feature Importance
│   │   └── preprocessingService.js# Data cleaning, validation, deduplication
│   └── routes/
│       ├── auth.js                # Module 3.1: User Authentication
│       ├── inventory.js           # Module 3.2: Medical Inventory Management
│       ├── patients.js            # Module 3.3: Patient Information Management
│       ├── dataMining.js          # Module 3.5: Data Mining Techniques (DMT)
│       ├── preprocessing.js       # Module 3.4: Data Preprocessing Pipeline
│       ├── monitoring.js          # Module 3.6 & 3.7: Stock & Expiry Surveillance
│       ├── reminders.js           # Module 3.8: Patient Refill Reminder (PRR)
│       └── reports.js             # Module 3.9: Report Generation
│
└── frontend/                      # React 19 + TypeScript + Vite
    ├── index.html
    ├── vite.config.ts             # Vite server with /api proxy to port 5000
    ├── tsconfig.json
    ├── package.json
    └── src/
        ├── main.tsx               # App entrypoint
        ├── App.tsx                # App navigation, state management & toasts
        ├── App.css                # Healthcare UI design system
        ├── index.css
        ├── types/
        │   └── index.ts           # Comprehensive TypeScript interfaces
        ├── services/
        │   └── api.ts             # Full REST API client
        ├── components/
        │   ├── Navbar.tsx         # Header navbar with live alert counters
        │   ├── Sidebar.tsx        # Navigation sidebar with status badge
        │   ├── Modal.tsx          # Accessible dialog modal
        │   ├── AlertToast.tsx     # Toast notification alerts
        │   └── DecisionTreeViewer.tsx # Interactive visual Decision Tree diagram
        └── pages/                 # ALL PAGES SEPARATELY AS TSX:
            ├── AuthPage.tsx               # Module 3.1: Authentication & Roles
            ├── DashboardPage.tsx          # Module 3.10: Central Clinical Dashboard
            ├── InventoryPage.tsx          # Module 3.2: Medical Inventory Management
            ├── PatientsPage.tsx           # Module 3.3: Patient Information Management
            ├── DataPreprocessingPage.tsx  # Module 3.4: Data Preprocessing & Cleaning
            ├── DataMiningPage.tsx         # Module 3.5: Decision Tree & Rule Engine
            ├── StockMonitoringPage.tsx    # Module 3.6: Medicine Stock Monitoring
            ├── ExpiryMonitoringPage.tsx   # Module 3.7: Expiry Date Monitoring
            ├── RefillReminderPage.tsx     # Module 3.8: Patient Refill Reminders (PRR)
            ├── ReportsPage.tsx            # Module 3.9: Report Generation & CSV Export
            └── SystemArchitecturePage.tsx # Chapter 2: Block Diagram & Pipeline Demo
```

---

## 🚀 Running the Project

### Prerequisites
- Node.js (v18 or higher; tested on Node v24)
- npm

### 1. Start the Backend Server
```powershell
cd backend
npm install
npm start
```
The backend API starts on **http://localhost:5000** (Health check: `http://localhost:5000/api/health`).

### 2. Start the Frontend Development Server
In a separate terminal:
```powershell
cd frontend
npm install
npm run dev
```
The frontend application starts on **http://localhost:5173** and proxies `/api` requests to the backend server.

### 3. Production Build
```powershell
cd frontend
npm run build
```

---

## 👥 Demo Credentials
Click the quick-fill buttons on the login screen or use:
- **Administrator**: `admin@prr-health.org` / `admin`
- **Medical Staff / Pharmacist**: `staff@prr-health.org` / `staff`
- **Patient**: `patient@prr-health.org` / `patient`
