# VitalMove Physiotherapy

A responsive frontend website for a physiotherapy and rehabilitation center, built with **React**, **Vite**, **Tailwind CSS**, and **React Router DOM**.

## Pages

- **Home (`/`)** — Hero section, treatment services, clinic introduction, 3-step recovery journey, FAQ accordion, and appointment call-to-action.
- **About Us (`/about`)** — Clinic story, mission and philosophy, patient-centred approach, core values, and placeholder team profiles.
- **Contact Us (`/contact`)** — Clinic details (placeholder data) and a demo-only appointment enquiry form with client-side validation.

## Tech Stack

- React.js (Vite)
- Tailwind CSS v4
- React Router DOM
- Lucide React (icons)
- Google Fonts (Manrope & Inter)

## Folder Structure

```text
src/
├── components/
│   ├── common/      # Navbar, Footer, Logo, Button, Container, SectionHeading
│   └── home/        # Hero, Services, ClinicIntro, RecoveryJourney, FAQ, AppointmentCTA
├── data/
│   └── clinicData.js
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Notes

- This is a **frontend-only** project. The contact form validates input in the browser and shows a demo confirmation message without booking a real appointment.
- Clinic contact details and team profiles in `src/data/clinicData.js` are placeholders and should be replaced before real-world use.
