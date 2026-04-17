# nottek

Desktop app for **nottek** — a bot-free, cloud-free meeting transcription tool. Record your mic, get a clean timestamped transcript, saved locally. No bots. No cloud. Audio never leaves your machine.

## Stack

- **Electron** + **React 18** + **TypeScript** via electron-vite
- **Tailwind CSS v4** for styling
- **WhisperX** (local) for transcription via a local FastAPI backend

## How it works

1. Hit record — mic audio is captured via the browser's `MediaRecorder` API
2. Hit stop — the full recording is converted to WAV and sent to the local backend
3. **WhisperX** transcribes it on-device using your CPU
4. Transcript appears in the app and is saved as a markdown file to `~/Desktop/Nottek/`

## Prerequisites

- Node.js 18+
- The [nottek backend](../backend) running on `localhost:8000`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
