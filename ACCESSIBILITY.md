# Accessibility

These notes should be usable by every IB Business Management student, whatever device, settings or assistive technology they use. The aim is to meet the [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) at level AA.

## What the site does

- **Keyboard:** a "Skip to content" link appears on the first press of Tab, focus outlines are visible, and flashcards flip with the Space key.
- **Screen readers:** pages use headings and a main landmark, buttons have names, and each diagram has a short text description.
- **Colour and contrast:** text is designed to meet the AA contrast ratio in both light and dark mode. Unit colours always come with a unit number or name, so you never need colour to tell units apart.
- **Light and dark mode:** follows your device setting, with a switch in the top bar.
- **Zoom and small screens:** pages reflow on phones and when zoomed in, so reading doesn't need sideways scrolling.
- **Motion:** animations are short and play once. If your device is set to reduce motion, nothing moves. The moving strip of key terms has a pause button.
- **No account and offline use:** nothing to sign up for, and the site can be installed and used without an internet connection.

## Supported environments

The site is built for current versions of Chrome, Edge, Firefox and Safari, on computers, Android phones and iPhones.

## How it was checked

In December 2026, the main pages were checked in light and dark mode with the automated tool [axe-core](https://github.com/dequelabs/axe-core) against WCAG 2.2 A and AA, with no issues found. They were also checked by keyboard, with reduced motion turned on, and at phone and laptop screen sizes in a Chromium browser.

## Known limitations

- Some wide diagrams and tables scroll sideways on narrow screens.
- Diagram descriptions summarise each diagram. Screen readers may not read every label inside it one by one.
- The site hasn't yet been tested with every screen reader, and automated tools can't find every problem.

## Report a barrier

If something is hard or impossible to use, please [report an accessibility barrier](https://github.com/d1v4nchik/DPBusinessManagement/issues/new?template=accessibility.yml). Say which page it was, what you were trying to do, and, if you're happy to, which device, browser and assistive technology you use. Reports are treated as bugs and fixed as soon as possible.
