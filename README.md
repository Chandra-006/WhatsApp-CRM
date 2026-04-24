# WhatsApp CRM (Mocked)

A simplified WhatsApp CRM system that **simulates** onboarding, template creation, campaign sequencing, and messaging **without using external WhatsApp/Meta APIs**.

## ✅ What this project covers

- **Auth**: Register/Login with JWT stored in `localStorage`
- **Onboarding (4 steps)**:
  - Business details → Industry → Objectives (max 3) → OTP verification
  - OTP is mocked (dev-only) and shown in UI/toast
  - Backend simulates Meta verification outcome:
    - 60% `connected`
    - 25% `pending`
    - 15% `failed`
- **WhatsApp module**:
  - Home checklist + objectives
  - Integration status UI (Connected/Pending/Failed)
  - Checklist updates are **persisted** to MongoDB
- **Templates**:
  - Create templates (header/body/footer/buttons, variables)
  - Template status simulated on create:
    - 70% `APPROVED`, 20% `PENDING`, 10% `REJECTED`
  - List with search + pagination + view/delete
- **Sequences**:
  - 4-step builder (Basic Info → Select Templates → Define Delays → Add Recipients)
  - List with pagination + view/delete + toggle + submit (mock run)
- **Inbox**:
  - Conversations + messages
  - Sending a message persists to DB and triggers an auto-reply after 2 seconds (mock)
- **Contacts**:
  - List with search + pagination
  - Create/delete (persisted)

## 🧱 Tech stack

- **Frontend**: React + Vite + React Router + Axios + React Hot Toast
- **Backend**: Node.js + Express + MongoDB (Mongoose)

## 🚀 Getting started

### Prerequisites

- Node.js (16+ recommended)
- MongoDB running locally (or update the connection string)

### Install

```bash
cd WhatsApp-CRM
npm run install:all
```

### Run (client + server together)

```bash
cd WhatsApp-CRM
npm run dev
```

- Client: `http://localhost:5173`
- Server: `http://localhost:5000`

### Server environment

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/whatsapp-crm
```

## 🔐 Dev OTP note (important)

This app **does not send real OTP** to your phone number (no external SMS/WhatsApp provider is used).

- When you reach onboarding Step 4, the OTP is mocked and shown as **Dev OTP** in the UI/toast.
- Default OTP is commonly `123456`.

## 📡 API (high-level)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Onboarding
- `POST /api/onboarding/business-details`
- `POST /api/onboarding/industry`
- `POST /api/onboarding/objectives`
- `POST /api/onboarding/send-otp`
- `POST /api/onboarding/verify-otp`

### WhatsApp (mocked)
- `GET /api/whatsapp/home`
- `GET /api/whatsapp/integration`
- `POST /api/whatsapp/connect`
- `PATCH /api/whatsapp/checklist`
- `POST /api/whatsapp/sync`
- `POST /api/whatsapp/send-test`

### Templates
- `GET /api/templates` (supports `search`, `page`, `limit`)
- `GET /api/templates/:id`
- `POST /api/templates`
- `DELETE /api/templates/:id`

### Sequences
- `GET /api/sequences` (supports `page`, `limit`)
- `GET /api/sequences/:id`
- `POST /api/sequences`
- `PUT /api/sequences/:id`
- `DELETE /api/sequences/:id`
- `PATCH /api/sequences/:id/toggle`
- `POST /api/sequences/:id/submit`

### Contacts
- `GET /api/contacts` (supports `search`, `page`, `limit`)
- `POST /api/contacts`
- `DELETE /api/contacts/:id`
- `GET /api/contacts/lists`
- `POST /api/contacts/lists`
- `POST /api/contacts/seed`

### Inbox
- `GET /api/inbox/conversations`
- `GET /api/inbox/conversations/:id/messages`
- `POST /api/inbox/conversations/:id/messages`
- `POST /api/inbox/seed`

## 🧪 Quick test flow

1. Open `http://localhost:5173`
2. Register → Login
3. Complete onboarding (use Dev OTP shown)
4. Go through:
   - `/whatsapp/home` and toggle checklist items (stored in DB)
   - `/templates` create templates and see simulated status
   - `/sequences` create + submit + toggle
   - `/inbox` send message and see auto reply
   - `/contacts` search/paginate/delete
