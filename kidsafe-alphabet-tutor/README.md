# KidSafe Alphabet Tutor 🌈

A friendly, speech‑first learning agent that teaches the English alphabet (A–Z) using a conversational voice interface and optional vision capabilities.  This repository contains a complete Next.js project scaffolded from the specification provided in the assignment.  It includes all of the boilerplate you need to get up and running locally or in Docker.

## Features

- 🎤 **Speech‑to‑Speech Loop**:  real‑time speech recognition and text‑to‑speech with interactive prompts.  (The current implementation uses browser APIs and simple stubs to keep the example lightweight.)
- 📷 **Vision Assist**:  optional camera panel placeholder where you could integrate a letter and object recognition model via TensorFlow.js.
- 🔤 **Phonics‑Focused Curriculum**:  per‑letter phoneme information, example words, and fun activities.
- 🧠 **Adaptive Memory**:  remembers the last few conversation turns for personalization and displays them in the UI.
- 🔒 **Safety & Privacy**:  a simple parental gate protects the settings panel and no data is persisted on the server.  All interactions remain in‑memory.
- ⚡ **Low Latency**:  the demo uses client‑side rendering and avoids network round‑trips wherever possible.

## Project Structure

This repository follows the standard [Next.js 14](https://nextjs.org/) app‑router layout and TypeScript conventions.

```
kidsafe-alphabet-tutor/
├── package.json          # project metadata and scripts
├── next.config.js        # Next.js configuration
├── tsconfig.json         # TypeScript configuration
├── .env.example          # example environment variables
├── Makefile              # convenience commands
├── Dockerfile            # multi‑stage Docker build
├── docker-compose.yml    # docker‑compose definition
├── README.md             # this file
├── public/
│   ├── favicon.ico       # application icon (placeholder)
│   └── sounds/
│       ├── success.mp3   # placeholder sound for correct answers
│       └── error.mp3     # placeholder sound for incorrect answers
├── src/
│   ├── app/
│   │   ├── layout.tsx    # root layout component
│   │   └── page.tsx      # home page implementation
│   ├── components/       # reusable UI components
│   │   ├── AvatarPanel.tsx
│   │   ├── LessonCard.tsx
│   │   ├── CameraPanel.tsx
│   │   ├── ControlsPanel.tsx
│   │   ├── MemoryPanel.tsx
│   │   ├── ProgressStrip.tsx
│   │   ├── SettingsPanel.tsx
│   │   └── ParentalGate.tsx
│   ├── hooks/            # custom React hooks
│   │   ├── useSpeechRecognition.ts
│   │   ├── useTextToSpeech.ts
│   │   └── useCamera.ts
│   ├── lib/              # shared logic and data
│   │   ├── store.ts
│   │   ├── lessons.ts
│   │   ├── speech.ts
│   │   ├── vision.ts
│   │   └── types.ts
│   └── api/
│       ├── talk/route.ts             # stubbed API endpoint for speech processing
│       ├── vision/letter/route.ts    # stubbed API endpoint for vision
│       └── lesson/current/route.ts   # stubbed API endpoint for lessons
└── tests/
    └── acceptance.test.ts            # simple smoke test
```

## Quick Start

### Prerequisites

- [Node.js 18+](https://nodejs.org/)  (tested against Node 18)
- [npm](https://www.npmjs.com/)  (comes with Node)
- A modern web browser with support for WebRTC and the Web Speech API

### Installation

1. Clone the repository (or extract the provided zip):

   ```bash
   git clone https://github.com/yourusername/kidsafe-alphabet-tutor.git
   cd kidsafe-alphabet-tutor
   ```

2. Install dependencies and set up your environment:

   ```bash
   make setup
   # or manually:
   npm install
   cp .env.example .env.local
   ```

   The `.env.example` file defines a few optional API keys and a parental gate answer.  Feel free to customise these values in your `.env.local`.

3. Run the development server:

   ```bash
   make dev
   # or: npm run dev
   ```

4. Open http://localhost:3000 in your browser.  You should see the colourful “ABC Learning Adventure” home page.  Try pressing the microphone button or toggling the settings.

### Docker Deployment

If you prefer containers, the provided `Dockerfile` and `docker-compose.yml` make it easy to run the application in a reproducible environment:

```bash
# Build and run with Docker
make docker-build
make docker-run

# Or use docker-compose
docker-compose up -d
```

The app will be available at `http://localhost:3000` and will serve static assets out of the bundled `.next` folder.

## UI Components

- **Mic Button**:  toggles listening state.  When pressed, the app flips its `isListening` flag and (in the real implementation) would start speech recognition.
- **Avatar Panel**:  displays a friendly robot emoji and greets the child by name.  The name is stored in the shared state.
- **Camera Panel**:  placeholder for a webcam preview and vision recognition.  Camera access can be toggled in settings.
- **Lesson Card**:  shows the current letter, its phoneme, example words and a suggested activity.  The activities rotate based on `currentActivityIndex`.
- **Progress Strip**:  five coloured dots representing earned badges.  Call `earnBadge()` on the store to increment.
- **Memory Panel**:  lists up to the last six conversation turns, tagged with the speaker.  New entries are added via `addToMemory()`.
- **Settings Panel**:  allows toggling camera and sound, adjusting speech rate and clearing memory.  Access is gated by the parental gate component.
- **Parental Gate**:  simple math question (default answer is `12`) that must be answered correctly before the settings panel is unlocked.

## Acceptance Tests

The `tests/acceptance.test.ts` file contains a smoke test that ensures the home page renders without crashing.  You can run it with `npm test`.  For a production system you would add more comprehensive tests covering each user story.

## Notes

- The speech and vision APIs are stubbed out in `src/lib/speech.ts` and `src/lib/vision.ts`.  They are intended as extension points where you can integrate cloud services like OpenAI, Google Cloud, or local TensorFlow.js models.
- The client‑side hooks (`useSpeechRecognition`, `useTextToSpeech` and `useCamera`) provide placeholders for working with browser APIs.  In a real deployment you would flesh these out to handle streaming audio, text‑to‑speech synthesis, and webcam access.
- No data is persisted on the server.  The application uses in‑memory state via [Zustand](https://github.com/pmndrs/zustand).  This keeps the demo lightweight and COPPA‑compliant.
- Tailwind CSS is used for styling.  The `tailwind.config.js` and `globals.css` files are configured to pick up styles from the `src` directory.  Feel free to customise the theme.

## Contributing

Contributions are welcome!  Please open an issue or pull request on GitHub if you find bugs or have ideas for improvements.

## License

This project is provided under the [MIT License](LICENSE).  Use it freely and share your own improvements.