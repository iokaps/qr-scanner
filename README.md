# QR Scanner Task Hunt Game

A mobile-first scavenger hunt game built with the Kokimoki SDK. Players use their smartphone cameras to scan physical QR codes placed around a location, unlock tasks, and compete for points in real-time.

## Game Overview

- **Player Mode**: Mobile camera scanner for finding and scanning QR codes
- **Host Mode**: Desktop control panel to start/stop game and monitor players
- **Presenter Mode**: Large screen display with live leaderboard and top 3 podium
- **10 Tasks**: Each with unique QR code, description, and point values (10-100 points)
- **Real-time Sync**: Scores and progress update instantly across all devices

## Quick Start Guide

### 1. Setup & Installation

### Prerequisites

- Node.js (v22 or higher)
- npm or yarn

### Installation

Install the dependencies:

```bash
npm install
```

### 2. Generate QR Codes

Generate printable QR codes for all 10 tasks:

```bash
npm run generate-qr
```

This creates a `qr-codes/` directory with:

- 10 individual PNG files (high-resolution QR codes)
- `printable-qr-codes.html` (print-ready page with all codes)
- See `qr-codes/README.md` for detailed setup instructions

### 3. Print and Place QR Codes

1. Open `qr-codes/printable-qr-codes.html` in your browser
2. Print (minimum 2cm x 2cm per code)
3. Place around your location according to task descriptions

### 4. Start Development Server

Start the development server:

```bash
npm run dev
```

This will start a local development server where you can test the game.

## How to Play

### For Players (Mobile)

1. Open the player link on your smartphone
2. Enter your name to join
3. Wait in lobby until host starts the game
4. Use camera scanner to find and scan QR codes around the location
5. View your progress in the Task List
6. Compete for the highest score!

### For Host (Desktop/Tablet)

1. Open the host link
2. Share player QR code/link for others to join
3. Click "Start Game" when ready
4. Monitor player progress in real-time
5. Click "Stop Game" to end

### For Presenter (Large Screen/TV)

1. Open the presenter link on a projector or large display
2. Shows real-time leaderboard with top 3 podium
3. Full rankings table with player names, tasks completed, and points
4. Updates automatically as players scan codes

## Game Features

- **Mobile-Optimized Scanner**: 12 FPS scan rate for battery efficiency
- **Duplicate Prevention**: Each task can only be scanned once per player
- **Instant Feedback**: Success/error overlays with task details
- **Progress Tracking**: View completed and remaining tasks
- **Live Rankings**: Real-time leaderboard on presenter screen
- **Configurable**: Edit tasks, points, and text in `default.config.yaml`

## Customization

Edit `default.config.yaml` to customize:

- Task names, descriptions, and point values
- QR code strings for each task
- UI text and messages
- Game title and labels

After editing, regenerate QR codes with `npm run generate-qr`.

### Building for Production

Build the game for production:

```bash
npm run build
```

### Uploading to Kokimoki

To upload your concept to Kokimoki, run:

```bash
kokimoki upload
```

**Important:** Before uploading again, you must update the version in `package.json`. You can do this:

1. Using the npm version command:

   ```bash
   npm version patch  # for bug fixes
   npm version minor  # for new features
   npm version major  # for breaking changes
   ```

2. Or manually edit the `version` field in `package.json`

Uploading with the same version will fail. Always increment the version before running `kokimoki upload` again.

## Learn More

Visit [kokimoki.com](https://kokimoki.com) for more information and documentation.
