# Kedar Pathare, portfolio

A fast, accessible, responsive portfolio built with plain HTML, CSS and JavaScript.
No frameworks, no build step and no third-party requests (the fonts are bundled).
It is ready to publish on GitHub Pages.

**Live address (once published):** https://kedardev01.github.io/dotnet-portfolio/

## What is inside

```
dotnet-portfolio/
├── index.html             Page content and structure
├── 404.html               Self-contained "page not found" screen
├── site.webmanifest       Icons and colours for browsers and phones
├── robots.txt             Search engine hints
├── sitemap.xml            Search engine sitemap
├── .nojekyll              Tells GitHub Pages to serve the files as they are
└── assets/
    ├── Kedar-Pathare-Resume.pdf  Downloadable one-page resume
    ├── css/style.css      Design tokens, layout, light and dark themes
    ├── js/main.js         Theme switch, mobile menu, section highlight, copy email
    ├── fonts/             Archivo and Cascadia Mono (SIL Open Font License)
    └── img/               Favicon, app icons and the social preview image
```

## Highlights

- **Clear introduction.** The hero headline identifies Kedar as an aspiring .NET Developer and includes a visible Download Resume button. The code-editor card shows a simple `KedarProfile.cs` example.
- **Light and dark themes.** Follows the visitor's system setting, with a switch that remembers their choice.
- **Accessible.** Passes automated WCAG 2.2 AA checks in both themes. Semantic landmarks, skip link, visible focus, keyboard-friendly menu, 44px touch targets and reduced-motion support.
- **Fast and private.** Self-hosted fonts, no trackers, no external scripts. The only JavaScript is `main.js` (about 5 KB).
- **Real console projects.** The programs shown on the site are in the [csharp-projects](https://github.com/kedardev01/csharp-projects) repository, linked once beneath the project cards.
- **Downloadable resume.** The one-page PDF is stored at `assets/Kedar-Pathare-Resume.pdf` and linked from the hero.
- **Share-ready.** Social preview image, canonical address, structured data for search engines, favicon and app icons.
- **Print-friendly.** Printing or saving as PDF produces a clean, light-coloured page.

## Preview on your computer

Double-click `index.html`, or open the whole folder in VS Code or Visual Studio (**File → Open → Folder**).

## Publish with GitHub Pages

1. On GitHub, create a **public** repository named `dotnet-portfolio`.
2. Upload the **contents** of this folder so that `index.html` sits at the repository root (do not upload the folder itself).
3. Commit to the `main` branch.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then **Save**.
5. After a minute or two the site is live at `https://kedardev01.github.io/dotnet-portfolio/`.

If you use a different repository name, search for `dotnet-portfolio` in `index.html`, `404.html`, `robots.txt` and `sitemap.xml`, and replace it.

## Customise

**Edit the code card.** The class in the hero is plain HTML inside `<div class="console__body">` in `index.html`. Each line is a `<span class="ln">`; add `in` for lines inside the class and `in2` for lines inside a member (they get the indent guide). Wrap the value of a long statement in `<span class="cont">`: it stays on one line on wide cards and drops to the next line on narrow ones. Comments (`c`) and method names (`fn`) have colours ready if you add them; keywords use `class="k"`, the class name `ty`, property names `pr`, strings `s` and punctuation `p`. Below the code sit the tagline (`.editor__tag`) and the purple status bar (`.editor__status`). Colours are defined under "Code editor card" in `assets/css/style.css`.

**Add a project.** In `index.html`, copy one `<article class="project">…</article>` block inside the `.projects` grid, then change the title, description and console lines. Wrap text that the user types in `<span class="t-in">`, results in `<span class="t-ok">` and warnings in `<span class="t-warn">`.

**Link a project to its source code.** Add this line inside the project's `<article>`, after the description (a ready-made example is also in an HTML comment above the grid):

```html
<p class="project__link"><a href="https://github.com/kedardev01/REPO-NAME" target="_blank" rel="noopener noreferrer">View source on GitHub<svg class="icon" aria-hidden="true"><use href="#i-external"/></svg></a></p>
```

**Update the résumé.** Replace `assets/Kedar-Pathare-Resume.pdf` with the revised PDF, keeping the same file name. The hero's **Download Resume** button already links to that file.

**Change colours.** Every colour is a variable at the top of `assets/css/style.css`. The light theme is in `:root` and the dark theme is in `:root[data-theme="dark"]`. The hero colour is `--field`.

**Update skills.** Edit the four category groups in the Technical Skills section. Add or remove a `<span class="skill-tag">` inside the category you want to change.

## Things to check before you publish

- **Email address.** The site uses `kedarpathare01@gmail.com`.
- **Phone number, email, LinkedIn and GitHub are public.** Remove any contact detail you would rather not share, in the Contact section and the hero links.
- **Internship details.** The "What I'm looking for" panel (role, duration, work mode) and the "Available for internships" badge are in `index.html`. Edit or remove them as your plans change.
- **Sample console output.** The output shown for each project is an illustration of how the program behaves. Replace it with real output from your programs whenever you like.

## Limits of a static site

GitHub Pages serves static files only, so this site cannot run C#, ASP.NET Core or SQL Server. The email button uses a `mailto:` link, which opens the visitor's email app. A form that sends messages by itself needs a backend or a form service.

## Credits

Fonts: [Archivo](https://github.com/Omnibus-Type/Archivo) and [Cascadia Mono](https://github.com/microsoft/cascadia-code), both under the SIL Open Font License 1.1 (see `assets/fonts/OFL-LICENSE.txt`).
