# Midnight Focus

A productivity dashboard that brings a Pomodoro timer, a to-do list, daily quotes and mood themes into one clean, responsive page. Built with plain HTML, CSS and JavaScript, with no frameworks.

![Midnight Focus screenshot](images/screenshot.png)

**Live demo:** _add your link here_

## Features

- **Live clock and greeting:** shows the current time and date, and the greeting changes between morning, afternoon and evening. The sun icon turns into a moon at night.
- **Pomodoro timer:** Focus (25 min), Short break (5 min) and Long break (15 min) modes with start, pause and reset. The countdown shows in the browser tab, and a sound plays when time is up.
- **Task manager:** add tasks (button or Enter key), mark them done, delete them, and see a live "x/y Completed" counter. Tasks are saved in `localStorage`, so they stay after a refresh.
- **Quote of the day:** get a new motivational quote with one click.
- **Mood / theme switcher:** six moods (Night, Rain, Coffee, Forest, Sunset, Focus). The background fades smoothly between pictures, and Rain adds an animated raindrop effect. Your choice is remembered.
- **Responsive layout:** built with CSS Grid and Flexbox. It adapts from large monitors to phones.

## Tech Stack

| Area | Tools |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 (Grid, Flexbox, animations, media queries) |
| Logic | Vanilla JavaScript (DOM, `setInterval`, `localStorage`, Web Audio API) |
| Icons | [Bootstrap Icons](https://icons.getbootstrap.com/) |

## Project Structure

```
midnight-focus/
├── index.html
├── styles.css
├── script.js
└── images/
    ├── bg-night.jpg
    ├── bg-rain.jpg
    ├── bg-coffee.jpg
    ├── bg-forest.jpg
    ├── bg-sunset.jpg
    ├── bg-focus.jpg
    ├── quote-bg.svg
    ├── mood-bg.jpg
    └── Task-bg.jpg
```

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/code-amisha/midnight-focus.git
   cd midnight-focus
   ```
2. Install the icon package
   ```bash
   npm install bootstrap-icons
   ```
3. Open `index.html` with the **Live Server** extension in VS Code.

## What I Learned

- Replacing `position: absolute` layouts with CSS Grid so the page works on every screen size.
- Handling events and updating the page with the DOM.
- Using `setInterval` and `clearInterval` to build a countdown timer.
- Saving and loading data with `localStorage`.
- Crossfading two background layers with CSS transitions.

## Future Improvements

- Statistics page with focus-time charts
- Settings page (custom timer lengths)
- Task times and reminders
- Ambient focus sounds

## Author

**Amisha**
[GitHub](https://github.com/code-amisha) · [LinkedIn](https://www.linkedin.com/in/amisha-parkot)