<div align="center">

<img src="docs/icon.svg" width="96" alt="Fenn the fox">

# Exam Hall English

A free, friendly course for English proficiency exams, with a learning path of short lessons, translated vocabulary, a daily plan built from your exam date and nine full timed mock exams.

**[Open the app](https://mo-badawi.github.io/exam-hall/)**

<img src=".github/images/path.png" width="820" alt="Today's plan and the learning path, with a streak and daily quests">

</div>

## Features

- **Learning path:** 13 units and 78 steps, with one question at a time and an explanation after every answer
- **Today's plan:** a short list for each day, made from your exam date, daily goal, weakest skill and what you have finished. Miss a day and the next one adjusts
- **Shadowing:** eight short talks to say after the voice, with stress and pauses marked. The browser shows which words it understood, and you can record yourself and compare
- **Check your own writing:** common slips, sample answers at B1, B2 and C1 with corrections, and four questions that give an estimated score. It works without Claude
- **Scholarship hub:** each scholarship with its deadline, the English score it needs next to your last mock exam, a document checklist and a calendar reminder. Eight well-known programmes link to their official pages
- **Mistakes notebook:** every wrong answer from lessons, practice sets and mock exams comes back until you get it right three times, on different days. It also shows where you lose the most points
- **Vocabulary:** 500 exam words with pronunciation, examples and translations in Arabic, French, Spanish and Turkish, plus flashcards with spaced review
- **Grammar and skills:** 14 grammar units and 4 step-by-step guides for reading, listening, writing and speaking
- **Practice:** 10 sets for reading, listening and use of English, with explained answers
- **Nine full mock exams**, with real timing, an explanation for every answer and estimated scores:
  - IELTS Academic: three tests, plus three 10-minute mini mocks
  - TOEFL iBT in the 2026 format: three tests, plus three 10-minute mini mocks. Your first modules decide how hard the second ones are
  - Duolingo English Test style, with 13 question types: three tests, plus three 10-minute mini mocks
- **Exam guide:** IELTS, TOEFL iBT, PTE Academic, Duolingo English Test, Cambridge C1 Advanced, Oxford Test of English Advanced and TOEIC
- **Motivation:** XP, day streak, daily goal, quests and badges
- **Your profile:** name, goal, and a photo or one of six Fenn characters and colours
- **Settings:** light, dark or system theme, text size, animations, sounds, voice accent and speed, daily goal and exam date
- **Five app languages:** English, Arabic (right to left), French, Spanish and Turkish. Lessons and exam tasks stay in English
- **Works everywhere:** phone and computer, light and dark mode, and offline after the first visit

| Learn | Practise | Remember |
| :---: | :---: | :---: |
| <img src=".github/images/phone-path.png" width="240" alt="Learning path on a phone"> | <img src=".github/images/phone-lesson.png" width="240" alt="A lesson question with its explanation"> | <img src=".github/images/phone-words.png" width="240" alt="Word list in dark mode"> |

| Your mistakes | Your profile | Your settings |
| :---: | :---: | :---: |
| <img src=".github/images/phone-mistakes.png" width="240" alt="Mistakes notebook, with the topics that cost the most points"> | <img src=".github/images/phone-profile.png" width="240" alt="Profile with a name, goal, streak and quests"> | <img src=".github/images/phone-settings.png" width="240" alt="Settings for language, appearance and sound"> |

<img src=".github/images/mock-exam.png" width="820" alt="A reading task in the TOEFL iBT mock exam, with its clock">

## Use it on a phone

Open the [app](https://mo-badawi.github.io/exam-hall/) and choose **Add to Home Screen** in the browser menu. Progress stays on that device. To combine two devices, use **Move your progress** in Settings.

## Run it on a computer

You need [Node.js](https://nodejs.org) 22.9 or newer.

```bash
npm install
npm start
```

Then open http://localhost:3000. This version also saves progress to a file and can use Claude for marking. Chrome or Edge is best, because dictation does not work in every browser.

## Turn on Claude marking (optional)

Everything else works without it. Marking, and translating words outside the course list, use the Claude API, which is paid separately from a Claude subscription.

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

To use a key instead, create one in the [Claude Console](https://platform.claude.com), copy `.env.example` to `.env`, put the key in it, and restart the app.

## Privacy

- There are no accounts, ads or tracking. The web version keeps progress in your browser only.
- The computer version saves progress in `data/progress.json`. `.env` and `data/` are never uploaded to GitHub.
- The local server accepts connections from its own computer only. It has no login, so do not put it on the public internet.
- Dictation uses the browser's speech service. Chrome sends the sound to Google to turn it into text.
- Answers you ask Claude to mark are sent to Anthropic. The default model, Claude Opus 5.6, needs 30-day data retention.

## Project structure

The app is plain HTML, CSS and JavaScript, with no build step.

| Path | What it holds |
| --- | --- |
| `docs/` | The app. GitHub Actions tests it and publishes it to GitHub Pages after every push to `main` |
| `docs/vocab.js`, `lessons.js`, `practice.js` | Course content |
| `docs/mock.js`, `mock2.js`, `mock3.js`, `mini.js` | The IELTS mock exams and mini mocks |
| `docs/toefl.js`, `toefl2.js`, `toefl3.js`, `toeflmini.js` | The TOEFL mock exams and mini mocks |
| `docs/det.js`, `det2.js`, `det3.js`, `detmini.js` | The Duolingo-style mock exams, mini mocks and their pictures |
| `docs/lesson.js` | The path, and how each lesson is built |
| `docs/shadow.js` | The shadowing talks, and how speech is compared with a sentence |
| `docs/marking.js` | Sample answers, common slips and the questions for marking yourself |
| `docs/hub.js` | The scholarship programmes, document list and deadline rules |
| `docs/plan.js` | The daily plan and the mistakes notebook |
| `docs/app.js`, `app.css`, `art.js` | The app, its design, and its original artwork |
| `docs/i18n.js` | The app language: one line per text, `English\|Arabic\|French\|Spanish\|Turkish` |
| `docs/sw.js`, `app.webmanifest` | Offline use and installing on a phone |
| `server.js` | Optional local server: progress file and Claude marking |
| `test/` | Checks for the content, lessons and server. Run them with `npm test` |

## Credits and disclaimer

Fonts: Nunito, Baloo Bhaijaan 2 and Noto Sans, under the [SIL Open Font License](docs/fonts/LICENSES.txt).

This is an independent study course. It is not connected with or approved by any exam board or by Duolingo. All practice material is original, and score estimates are approximate.
