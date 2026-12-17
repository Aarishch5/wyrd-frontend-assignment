# Frontend assignment: "What do I do first?"

This repo is a working copy of one screen from a production studio's work tracker: **All work**, a list of 50 jobs across 5 clients. Every item has the same visual weight, so the late and blocked work hides among the rest.

![The starting screen](docs/starting-screen.png)

All names, clients and brands in this repo are made up.

## My design approach

Looking at the current screen, most tasks look the same. I want an admin to quickly find what needs attention without going through every row.

### Three questions

1. Which tasks are overdue or blocked?
2. Which unfinished tasks are due today?
3. Who is working on them, and for which client?

### Changes I'm planning

- Make overdue, blocked, and due-today tasks stand out.
- Keep status, priority, owner, and due date visible.
- Put client and brand together so there are fewer columns.
- Keep completed tasks out of the way, but still easy to find.
- Show the ID in task details. It doesn't need a whole column, but it helps tell similar tasks apart.
- Remove links that aren't needed on this screen.

### Features

I'll build this using React, TypeScript (TSX), and Tailwind CSS.

Clicking clients in the sidebar will filter their tasks. The admin can select more than one client and also filter by due date, priority, status, or owner. I'll add title search with a short debounce, and it will work with the filters.

I'll show tasks in batches using infinite scrolling, with a "Load more" button too. I haven't decided the batch size yet. Search, filters, and sorting will apply to the full list before showing a batch. Changing the search or filters will start the list again from the first batch.

I'll show how many tasks match, an option to clear filters, and a message when nothing matches.

### Layout and testing

On laptops, I'll use a sidebar and table. On phones, I'll use cards and expandable filters. Both will have light and dark themes.

I'll use the date given in the JSON for deadlines. I'll check the filters together, both screen sizes, and the normal, empty, and overloaded states. I'll also check if someone can answer the three questions within five seconds.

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
