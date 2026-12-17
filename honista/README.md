# Honista

Social app UI built with **React + Vite**, **HeroUI** components and **Lucide** icons.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Pages

| Route         | File                       |
| ------------- | -------------------------- |
| `/login`      | `src/pages/LoginPage.jsx`  |
| `/signup`     | `src/pages/SignupPage.jsx` |
| `/home`       | `src/pages/HomePage.jsx`   |
| `/profile`    | `src/pages/ProfilePage.jsx`|
| `/post/:id`   | `src/pages/PostPage.jsx`   |

## Folders

- `src/pages` – one file per screen
- `src/components` – small reusable pieces (sidebar, post card, comments...)
- `src/data/mockData.js` – fake data and images; swap for a real API later

## Notes

- Images come from picsum.photos and pravatar.cc, so you need internet.
- `lucide-react` is pinned to 0.468 because the Google / Apple / Facebook / X
  icons were removed in later versions.
