# Frontend assignment: "What do I do first?"

This repo is a working copy of one screen from a production studio's work tracker: **All work**, a list of 50 jobs across 5 clients. Every item has the same visual weight, so the late and blocked work hides among the rest.

![The starting screen](docs/starting-screen.png)

All names, clients and brands in this repo are made up.

## My design approach

Repo: [wyrd-frontend-assignment](https://github.com/Aarishch5/wyrd-frontend-assignment)

I wanted the admin to find important tasks without reading every row.

### Three questions

1. Which tasks are overdue or blocked?
2. Which unfinished tasks are due today?
3. Who is working on them, and for which client?

### What I removed, grouped and moved

- Removed the ID and type columns to give more space to task titles. Their details are still available on hover, or by tapping Details on phones.
- Grouped client and brand in one column because they belong together.
- Moved overdue, blocked and due-today tasks to the top so the admin sees them first. Completed tasks are still in the list.

### Why I added these

- **Filter buttons:** Show the number of overdue, blocked and due-today tasks. Click one to see those tasks. Show all brings back all tasks matching the search and selected clients.
- **Search:** Find a task by its title instead of scrolling through the list.
- **Clickable clients:** Click a client to see their tasks. You can select more than one. Click again to unselect.

### Layout

I used React, TypeScript and Tailwind CSS. On laptops, the table scrolls while the sidebar stays in place. On phones, tasks use cards and the menu and filters can be opened or closed. The theme button switches between light and dark mode and saves the choice.

Due dates use the `today` date from the JSON. Search and filters work together, and a message shows when no tasks match.

## Your task

**1. Decide what matters (in your notes).** Write down the 3 questions a person opening this screen at 10 am most wants answered.

**2. Redesign the screen so each of those questions can be answered in under 5 seconds.** You may remove, group, hide behind a click, or reorder anything. You may not drop information the person needs.

**3. Build it here.** Change this page in place: HTML/CSS/JS, or move it to React or any framework you like. It must:

- work on a laptop screen and a phone screen, in light and dark themes
- read the real data from `data/` (filters must work on the data, not on a hard-coded mockup)
- show three states: normal, empty (no data), and overloaded (5x the normal data)

**Time:** about 5 hours in total. Take up to 5 days.

**AI tools are allowed.** Add a short note on how you used them.

## Run it

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Then open the link shown in the terminal.

To check the build:

```bash
npm run build
npm run preview
```

To check lint errors, run `npm run lint`.

## The data

- `data/work-items.json`: `today` (treat this as the current date) and the 50 `items`. Each has `id`, `title`, `client`, `brand`, `type`, `status` (`todo`, `in_progress`, `client_review`, `blocked`, `done`), `priority` (`low`, `normal`, `high`, `urgent`), `owners` (initials) and `due` (YYYY-MM-DD).
- `data/people-and-clients.json`: who the initials belong to, and each client's brands.

You may add fields if your design needs them; say which and why.

## How to submit

1. Click **Use this template** (or fork) to make your own copy, and work there. Please don't open pull requests against this repo.
2. Commit as you go: we read your commit history to see how the design changed.
3. Deploy it (Vercel, Netlify or GitHub Pages) and send us:
   - the link to your repo
   - the live link
   - a short note (max 1 page): your 3 questions, and what you removed, grouped and moved, and why.

## What we look at

- **Clarity and hierarchy:** the 3 questions are answerable at a glance; late work is obvious without reading.
- **What you cut or grouped, and why:** clear reasons tied to what the person needs.
- **Built page quality:** the live link works on phone and laptop, with real data and both themes.
- **States and real data:** empty and overloaded states handled well.
- **Consistency:** the same spacing, type sizes and colours throughout.
