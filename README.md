# Article Preview Component

This is my solution to the [Frontend Mentor Article Preview Component challenge](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). The goal was to build a responsive article card and implement the share interaction as close as possible to the provided designs.

## Screenshots

### Desktop

![Desktop screenshot of the finished article preview component](./screenshots/desktop-solution.png)

### Mobile

![Mobile screenshot of the finished article preview component](./screenshots/mobile-solution.png)

## Links

- Solution repository: [GitHub](https://github.com/meligavincent/article-preview-component-master)
- Live site: [GitHub Pages](https://meligavincent.github.io/article-preview-component-master/)

## Overview

Users can:

- View the article preview card on mobile and desktop layouts.
- Open and close the social sharing panel with the share button.
- Navigate the interactive share button with keyboard focus styles.
- Get the correct expanded state through `aria-expanded` when the share panel is toggled.

## Built With

- Semantic HTML5
- CSS custom properties
- Responsive layout with media queries
- Vanilla JavaScript
- GitHub Pages

## What I Learned

This project helped me practice building a small UI component with clean structure and accessible interactions. I focused on keeping the JavaScript simple by toggling a single class for the share panel and updating `aria-expanded` so the control state is exposed to assistive technologies.

```js
const isActive = socialSection.classList.toggle("active");

shareButton.setAttribute("aria-expanded", String(isActive));
```

I also worked on responsive styling so the share section adapts between the mobile active state and the desktop popover-style layout.

## Testing Notes

- Checked the layout at desktop and mobile widths with Playwright screenshots.
- Tested the share button interaction in the browser and confirmed `aria-expanded` changes between `false` and `true`.
- Checked keyboard focus on the share button so the interactive control remains visible when navigating without a mouse.

## Continued Development

For future projects, I want to keep improving:

- README documentation quality.
- Accessibility details for interactive UI components.
- More precise spacing and layout matching from static design files.
- Cleaner responsive CSS organization.
- More granular commits from the beginning of each build.

## Running Locally

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/meligavincent/article-preview-component-master.git
cd article-preview-component-master
```

No build step is required because this is a static HTML, CSS, and JavaScript project.

## Acknowledgments

Challenge by [Frontend Mentor](https://www.frontendmentor.io/).
