# CyberSafe Quiz

**A cyber safety quiz for early learning educators and the families they work with.**
Built with HTML, CSS and JavaScript as Project 1 (Online Quiz).

## Live site

Once deployed with GitHub Pages, the site will be live at:
`https://weikitleong.github.io/ELCC/`

## Purpose

Early learning centres hold sensitive information about children and families: contact details, health and developmental records, photos and payment details. CyberSafe Quiz helps educators and families build the everyday habits that protect that information.

## Value to users

- Practises real situations, such as a fake fee email, a photo-consent question or a shared sign-in tablet.
- Gives instant feedback with a short explanation after every answer, so users learn as they go.
- Randomises question and option order each attempt, so it can be retaken without becoming predictable.
- Finishes with a score, grade and a full review of every question.
- Works on phones, tablets and desktops.

## Features

| Feature | What it does | Why it helps |
|---|---|---|
| Home screen | Explains the quiz and lists the topics | Users know what to expect before starting |
| How To Play page | Step-by-step instructions and question types | Clear guidance on starting, navigating and how answers are marked |
| 20 randomised questions | 10 multiple choice, 5 true/false, 5 fill in the blank | Variety keeps attempts fresh |
| Instant feedback | Green or red marking plus an explanation | Immediate learning from mistakes |
| Previous / Next navigation | Move back to review earlier answers | Users stay in control |
| Progress bar | Shows how many questions are answered | Clear sense of progress |
| Results screen | Score ring, percentage, grade and full review | Shows strengths and gaps |

### Screenshots

Add screenshots to `assets/images/` and link them here, with a one-line description of each:

- `assets/images/screenshot-home.png` - Home screen
- `assets/images/screenshot-howto.png` - How To Play page
- `assets/images/screenshot-quiz.png` - A question with feedback
- `assets/images/screenshot-results.png` - Results and review

## Topics covered

Phishing and scam emails, passwords and multi-factor login, children's photos and consent, privacy and data breaches (Australian context), safe Wi-Fi and shared devices, ransomware and backups, staff access and updates, and reporting scams.

## Technologies

HTML5, CSS3 and vanilla JavaScript. No libraries or frameworks. Fonts are loaded from Google Fonts (Space Mono and DM Sans).

## Design notes

- Palette: purple, white and grey, with green and red used only to mark correct and incorrect answers.
- Responsive layout using CSS media queries at 640px and 420px.
- Semantic HTML with ARIA labels and live regions for feedback and progress.
- The site uses no images, so there is no alt text to supply. If you add any, give each one alt text.

## File structure

```
index.html
README.md
assets/
  css/style.css
  js/questions.js   (question bank and shuffle function)
  js/quiz.js        (quiz engine: state, navigation, scoring, results)
  images/           (screenshots)
```

## Run locally

Open `index.html` in a browser. No build step is needed.

## Deployment (GitHub Pages)

1. Push the project to a GitHub repository.
2. Open the repository's **Settings**, then **Pages**.
3. Under **Source**, choose the `main` branch (or `master`) and the root folder, then save.
4. Open the URL GitHub shows once the site is published, and check it matches your local version.

## Testing

### Automated smoke test (completed)

A scripted test loaded the page in a simulated browser (jsdom) and ran the full quiz flow. All checks passed:

- 20 questions loaded, and every correct answer is one of its options
- Question types: 10 multiple choice, 5 true/false, 5 fill in the blank
- Home, How To Play, quiz and results screens switch correctly
- Next is disabled until a question is answered
- Feedback appears after answering, and Previous restores the earlier question
- Answering 12 of 20 correctly produced a score of 12 / 20 (60%, grade C)
- The review shows 20 cards, and restarting returns to the home screen
- Question order differs between attempts

This test does not check appearance, layout or real-device behaviour.

### Still to complete before submission

Record your results here, including every error or warning found and how you fixed it.

| Check | Tool | Result | Notes and fixes |
|---|---|---|---|
| HTML validation | https://validator.w3.org | | |
| CSS validation | https://jigsaw.w3.org/css-validator/ | | |
| JavaScript linting | JSHint or https://javascriptvalidator.net | | |
| Responsive layout | Browser dev tools at roughly 1200px, 768px, 400px | | |
| Keyboard use | Tab through every control; Enter and Space select answers | | |
| Colour contrast | Check text and background pairs with a contrast checker | | |
| Deployed site | Compare the live site with the local version | | |

## Attribution

All HTML, CSS and JavaScript was written for this project. The Fisher-Yates shuffle is a standard algorithm, implemented here from scratch. Fonts are from [Google Fonts](https://fonts.google.com). If you add code from a tutorial or library, credit its source in a comment above the code and list it here.

## Author

Kit Leong - [@Weikitleong](https://github.com/Weikitleong)
