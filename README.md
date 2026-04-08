# User Directory Project For SynOPTION India Pvt Ltd

This is a simple User Directory website built with **React 19**, **TypeScript**, and **Tailwind CSS 4**. I built this using React to show how to handle data, forms, and basic search features in a clean way. including custom hooks, debounced search logic, and responsive UI design.

## What it does

* **Manage Users**: You can add new people, edit their details, or just view their full profile.
* **Easy Searching**: You can search for anyone by their name or email address.
* **Filtering**: There are dropdowns to filter the list by their role (like Admin or Editor) or if they are currently Active or Inactive.
* **Saves your work**: I used localStorage so that any users you add or change stay there even if you close the tab.
* **Fast Search**: The search doesn't lag because it waits a split second for you to stop typing before it filters the list.

## How I built it

* **Simple Logic**: I put all the "brain" of the app logic for adding, editing, and filtering into one custom hook to keep the rest of the code clean.
* **Reusable Parts**: I made basic components for things like Buttons, Inputs, and Cards so the design looks the same on every page.
* **Smart Filtering**: The app only recalculates the list when it absolutely has to, which keeps it feeling snappy.
* **Form Checks**: The "Add User" form makes sure you don't leave important fields empty and checks if the email address is written correctly.

## 📂 Project Structure

```text
src/
├── components/
│   ├── ui/          # Reusable design system atoms (Button, Card, etc.)
│   └── UserForm.tsx # Core form engine for Add/Edit/View
├── hooks/
│   └── useUserDirectory.ts # Centralized business logic & persistence
├── pages/           # Route-level view components
├── types.ts         # TypeScript interfaces and literal types
└── AppRouter.tsx    # Declarative routing configuration
```

## Future Improvements
* Add a "Delete" button to remove users from the list.
* Add pop-up notifications to confirm when a user is saved.
* Make the table sortable by clicking on the headers.
- Unit/Integration testing using jest or cypress
- 

## How to run it

1. Install everything: `npm install`
2. Start the project: `npm run dev`
3. Build for final use: `npm run build`

---
<br />

---
---
**Developed by:** [Jagadish Chauhan](https://jagadish-chauhan.vercel.app)