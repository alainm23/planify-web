---
title: "Planify 4.22.0 — Views in their own windows, keyboard shortcuts, a new change history, and more"
date: 2026-12-23
description: "Open Today, Scheduled, filters, labels and projects in their own windows, work faster from the keyboard, move tasks straight into sections, pick custom colors, follow every change in a new timeline, and sync deadlines with CalDAV and Nextcloud."
tags: ["release", "windows", "keyboard", "caldav", "design", "gnome"]
---

Just in time for the holidays 🎄, Planify 4.22.0 is here. You can now open views in their own windows, do much more from the keyboard, move tasks straight into a section, and pick any color you like. The sidebar filters, the preferences and the change history got a redesign, and deadlines now sync with CalDAV and Nextcloud. Let's take a look.

---

### 🪟 Views in Their Own Windows

Today, Scheduled, filters, labels and projects can now be opened in a separate window from the button in the header bar. Keep your Inbox in one window and Today in another, side by side. Pressing the button again focuses the window that's already open, and `Ctrl+W` closes it.

- Each window has its own task details sidebar
- Board and list views, sections and "New section" work in project windows
- Reordering tasks in one window updates the others showing the same project
- Multi-select works in any window, one window at a time

<figure style="text-align: center;">
  <img src="/blog/4.22.0/windows.png" alt="Views in their own windows" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    Views in their own windows
  </figcaption>
</figure>

---

### ⌨️ Keyboard Shortcuts

Planify is now much easier to use without leaving the keyboard:

- **`Ctrl+A`** selects all tasks in a project
- **`Shift+click`** selects a range of tasks
- **Arrow keys** move between tasks, and **`Enter`** or **`Space`** open or select them
- **`Alt+Up`** and **`Alt+Down`** move the focused task up and down
- **`Delete`** deletes the selected tasks, and **`Ctrl+Z`** brings back the last one you deleted
- **`Ctrl+W`** closes a view opened in its own window

<div class="max-w-2xl mx-auto">
  <figure class="w-full">
    <video
      class="w-full rounded-lg shadow-md"
      controls
      src="/blog/4.22.0/keyboard.mp4">
    </video>
    <figcaption class="mt-2 text-center text-sm text-gray-600">
      Working from the keyboard
    </figcaption>
  </figure>
</div>

---

### 📂 Move Tasks Into a Section

When you move a task to another project, the Move dialog now lets you pick one of its sections, or "No Section", instead of dropping the task at the top. It works for a single task and for several selected tasks.

The dialog also shows more to help you pick: task counts next to each project and section, subprojects indented under their parent, and a green "Current" badge on the place where the task is now.

<figure style="text-align: center;">
  <img src="/blog/4.22.0/move-to-section.png" alt="Move tasks into a section" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    Choosing a section when moving tasks
  </figcaption>
</figure>

---

### 🕒 A New Change History

The change history of a task is now a timeline. Each kind of change has its own colored icon, changes on the same day are joined by a line, and every entry reads as a sentence: "Changed the due date", "Made the task repeat", "Moved to Work › Events".

- Old and new values side by side, with priorities shown as P1–P4 and due dates including how they repeat
- Edits to the title and description highlight the words that were removed and added
- Filters for All, Dates, Status and Content, also usable with the keyboard

<figure style="text-align: center;">
  <img src="/blog/4.22.0/change-history.png" alt="Change history timeline" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    The new change history
  </figcaption>
</figure>

---

### 🎨 Custom Colors and Easier-to-Read Labels

Projects, labels and sections are no longer limited to the preset palette. A new **Custom…** swatch at the end opens a color picker where you can choose any color or type a hex value. It isn't offered for Todoist, which only accepts its own colors.

Label text on tasks is also easier to read: it now adapts to the theme, darker in light mode and lighter in dark mode, so even yellow labels stay readable. Task rows now show as many labels as fit, and the rest go into a "+N" chip that lists them on hover.

<figure style="text-align: center;">
  <img src="/blog/4.22.0/custom-colors.png" alt="Custom colors" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    Picking a custom color
  </figcaption>
</figure>

---

### 🧭 Redesigned Sidebar Filters

The filters at the top of the sidebar have a fresh look. In grid view they are cards with a colored icon and a larger count, and the selected one is filled with its color. In list view, counts are shown as pills. Today's count no longer includes overdue tasks; those now get their own red pill.

<figure style="text-align: center;">
  <img src="/blog/4.22.0/sidebar-filters.png" alt="Redesigned sidebar filters" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    The new sidebar filters
  </figcaption>
</figure>

---

### ⚙️ Refreshed Preferences

- **Appearance**: style (System, Light, Dark) and colors (Planify, Adwaita) are now separate choices, with redrawn previews for Planify's dark themes
- **General**: General and Task Settings are merged into a single page, grouped into Tasks, Task Details, Reminders, Date and Time, and System
- **Main page**: links to reach us at the bottom, the number of connected accounts, and clearer subtitles

<figure style="text-align: center;">
  <img src="/blog/4.22.0/appearance.png" alt="Redesigned Appearance page" class="mx-auto rounded-lg max-w-xl w-full" />
  <figcaption style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
    The new Appearance page
  </figcaption>
</figure>

---

### ✨ More New Features

- **Deadlines sync with CalDAV and Nextcloud** — when a task has both a date and a deadline, they show up as start and due dates in Nextcloud Tasks
- **Smarter Quick Add** — a detected date is removed from the title, so "Buy milk tomorrow" becomes "Buy milk" due tomorrow, and weekdays like "next monday at 3pm" or "el viernes" are now recognized
- **CLI changes sync** — tasks added or edited with `planify-cli` are sent to your server and show up in the open window right away
- **Remove Unused Labels** — a new action in the Labels view lists labels no task uses, so you can clean them up in one go. The Labels view itself is simpler, with the menu on right-click
- **Reminder notifications open their task** when you click them
- **Quick Add bounces** when a task is added and the dialog stays open, so it's clear it worked
- **Narrow windows** — header bar buttons and Quick Add no longer get cut off

---

### ☁️ Google Tasks Is Almost Here

Planify already supports **Google Tasks**: signing in with your Google account, syncing your task lists, and creating, renaming and deleting them. Before we can turn it on for everyone, Google has to review and approve Planify's access to its API. We're waiting for that approval now, and Google Tasks will be enabled in an update as soon as it comes through.

---

### 🐛 Bug Fixes & Performance

- Fixed **notes on local projects** not being saved after restarting Planify
- Fixed a **crash** when a task was updated while its description was closing
- Fixed **nesting a project** as a subproject on Todoist
- Fixed **menus** growing faster than the rest of the window with a custom font size
- Fixed **label capitalization** changes made in another CalDAV client being ignored
- Fixed **selected subtasks** being detached from their parent when moved together
- Fixed the **selection circle** on board cards not toggling in multi-select
- Fixed **completing a task** not being recorded in its change history
- Several **CalDAV sync fixes** for subtasks, reminders and conflicting tasks
- **Faster loading and lower memory use** with many tasks

---

## 💖 GitHub Sponsors

Planify is now on **[GitHub Sponsors](https://github.com/sponsors/alainm23)**. If Planify helps you stay organized, sponsoring is a simple way to support its development directly, and you'll find it together with the other options on the [Support page](/donate). Thank you to everyone who already supports the project!

---

## 💬 Get Involved

Planify thrives thanks to community feedback and contributions. You can help by:

- **🌍 Translate**: Help bring Planify to your language via [Weblate](https://hosted.weblate.org/engage/planner/)
- **🐛 Report bugs**: Found an issue? [Open an issue on GitHub](https://github.com/alainm23/planify/issues)
- **💡 Suggest features**: Share your ideas for making Planify even better
- **📢 Spread the word**: Follow [@planifyapp](https://mastodon.social/@planifyapp) on Mastodon
- **☕ Support development**: [Support Planify's development](/donate)

---

**Download Planify 4.22.0 now on [Flathub](https://flathub.org/en/apps/io.github.alainm23.planify)**

Merry Christmas and happy holidays! 🎄✨
