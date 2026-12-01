# ¡Aprobado! — Spanish 3–4 Study Studio

A zero-dependency static web app built for **Spanish 3–4 (Intermediate)** students, ready to host on **GitHub Pages**.

## Features
- **Flashcards** with 3D flip, keyboard shortcuts (`Space`, `←`/`→`, `1`/`2`/`3`), ES ↔ EN direction toggle, Spanish audio pronunciation, and mastery tracking.
- **Built-in Spanish 3–4 Decks**: Subjunctive Triggers (WEIRDO), Connectors & Essay Transitions, False Cognates & Tricky Verbs, Environment/Culture/Society, and Por vs. Para Expressions.
- **Quizzes & Fill-in-the-Blank Practice**:
  - **Fill-in-the-Blank (Grammar)**: Contextual sentences covering *Preterite vs. Imperfect*, *Present Subjunctive*, *Por vs. Para*, *Future & Conditional*, and *Ser vs. Estar*, with hints, accent-mark buttons, and explanations.
  - **Multiple Choice (Vocab)** & **Type-the-Answer (Vocab)**: Works with every built-in and custom deck, with accent-mark feedback and missed-question retry.
- **Custom Word Lists ("My Lists")**: Create your own class vocab decks, paste bulk lists from class notes (`Spanish - English`), and export/import JSON backups.
- **Offline & Persistent**: Progress, study streaks, dark mode, and custom decks are saved automatically in `localStorage`.

## How to Put This on Your GitHub Website (GitHub Pages)

Because this app uses plain HTML, CSS, and JavaScript (ES modules), **no build step is required**.

1. Create a new repository on [GitHub](https://github.com/new) (for example, `spanish-studio`, or use your existing `<username>.github.io` repository).
2. Upload all files in this folder (`index.html`, `styles.css`, `app.js`, `data.js`, `README.md`) to the root of the repository (or push via Git).
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
5. After ~1 minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`!

> **Local preview**: You can double-click `index.html` directly in your browser to try it out before uploading to GitHub.
