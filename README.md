# Exam Hall English

A personal course for English proficiency exams: IELTS, TOEFL iBT, PTE Academic, Duolingo, Cambridge C1 Advanced, Oxford Test of English Advanced and TOEIC.

- A learning path of 13 units: short lessons with instant feedback, sounds and explanations
- XP, day streak, daily goal, quests and badges, with Fenn the fox as your guide
- 500 words with pronunciation, examples and translations in Arabic, French, Spanish and Turkish, with flashcards and quizzes
- 14 grammar units, 4 skill guides and 10 practice sets with explained answers
- A full timed IELTS-style mock exam with band estimates
- Writing and speaking marked by Claude (optional)
- Light and dark mode, on computers and phones. The course itself needs no internet

## Run it

You need [Node.js](https://nodejs.org) 22.9 or newer.

```bash
npm install
npm start
```

Then open http://localhost:3000. Chrome or Edge is best, because dictation does not work in every browser.

## Use it on your phone, without the computer

Put the `public` folder on any static web host with https, such as Cloudflare Pages. This repository can stay private.

- Connect the repository, leave the build command empty, and set the build output directory to `public`.
- Open the address on your phone and choose "Add to Home Screen". After the first visit it also opens offline.
- Anyone who has the address can open the course, but your progress stays on your phone.
- Claude marking works only on your computer, so never put an API key on the web host.
- To combine progress from two devices, use "Move your progress" in the Me tab. Devices do not sync by themselves.

## Turn on Claude marking (optional)

Everything else works without it. Marking, and translating words outside the course list, use the Claude API, which is paid separately from a Claude subscription.

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

To use a key instead, create one in the [Claude Console](https://platform.claude.com), copy `.env.example` to `.env`, put the key in it, and restart the app.

## Your data

- Progress is saved in `data/progress.json` on your computer. To move to another computer, copy that file.
- `.env` and `data/` are never uploaded to GitHub.
- The server accepts connections from this computer only. It has no login, so do not put it on the public internet.
- Dictation uses your browser's speech service. Chrome sends the sound to Google to turn it into text.
- Answers you ask Claude to mark are sent to Anthropic. The default model, Claude Opus 5.6, needs 30-day data retention.

## Files

| Path | What it holds |
| --- | --- |
| `server.js` | Local server: files, progress, Claude |
| `public/vocab.js` | Words, one per line |
| `public/lessons.js` | Exams, grammar and skills |
| `public/practice.js` | Practice sets, writing and speaking tasks |
| `public/mock.js` | The mock exam |
| `public/lesson.js` | The path, and how each lesson is built |
| `public/art.js` | Fenn the fox and all icons, drawn for this app |
| `public/fonts/` | Nunito, Baloo Bhaijaan 2 and Noto Sans, under the Open Font License |
| `public/sw.js`, `public/app.webmanifest` | Offline use and installing on a phone |
| `public/app.js`, `public/app.css` | The app and its design |

`npm test` checks the content and the server.

This is an independent study course, not connected with any exam board. All practice material is original, and score estimates are approximate.
