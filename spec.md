# QR Scanner Task Hunt Game - Specification

## Game Overview

A mobile-first scavenger hunt game where players use their smartphone cameras to scan physical QR codes placed around a location. Each QR code unlocks a unique task with a description and awards points. Players compete to scan all tasks and earn the highest score.

## Game Flow

### Player Experience

1. **Join Game**: Player opens link on mobile device, enters name
2. **Wait in Lobby**: See other connected players, wait for host to start
3. **Game Starts**: Automatically navigate to scanner view
4. **Scan QR Codes**: Use camera to scan codes around the location
5. **Complete Tasks**: Each successful scan reveals task details and awards points
6. **View Progress**: Switch to task list view to see completed/remaining tasks
7. **Game Ends**: View final rankings on presenter screen

### Host Experience

1. **Setup**: Print QR codes and place them around location
2. **Start Game**: Open host link, see player connections, click "Start Game"
3. **Monitor**: Watch player progress in real-time
4. **End Game**: Click "Stop Game" when time expires or when ready

### Presenter Experience

1. **Display**: Open presenter link on large screen/projector
2. **Show Rankings**: Real-time leaderboard with top 3 podium + full rankings
3. **Live Updates**: See players' scores update as they scan codes

## Game Mechanics

### Scoring System

- Each task has a fixed point value (10-100 points)
- Duplicate scanning prevention (can only scan each QR code once per player)
- Points are immediately added to player's total score
- Leaderboard updates in real-time across all devices

### Task Structure

Each task consists of:

- **Task ID**: Unique identifier (e.g., "TASK_001")
- **QR Code**: String encoded in QR code matching task ID
- **Name**: Short task title
- **Description**: What the player found/accomplished
- **Points**: Score awarded for completing this task

## 10 Game Tasks

### Task 1: Welcome Station

- **ID**: `TASK_001`
- **QR Code**: `QR_WELCOME_001`
- **Name**: "Welcome Station"
- **Description**: "You found the starting point! Begin your adventure here."
- **Points**: 10

### Task 2: Red Door Discovery

- **ID**: `TASK_002`
- **QR Code**: `QR_REDDOOR_002`
- **Name**: "Red Door Discovery"
- **Description**: "Behind the red door lies mystery. You've uncovered the first clue!"
- **Points**: 20

### Task 3: Library Archive

- **ID**: `TASK_003`
- **QR Code**: `QR_LIBRARY_003`
- **Name**: "Library Archive"
- **Description**: "Knowledge is power. You've located the ancient library archives."
- **Points**: 30

### Task 4: Garden Sanctuary

- **ID**: `TASK_004`
- **QR Code**: `QR_GARDEN_004`
- **Name**: "Garden Sanctuary"
- **Description**: "Nature's peaceful corner. Take a moment to breathe in this hidden garden."
- **Points**: 25

### Task 5: Rooftop Vista

- **ID**: `TASK_005`
- **QR Code**: `QR_ROOFTOP_005`
- **Name**: "Rooftop Vista"
- **Description**: "Climb high to see far. You've reached the highest viewpoint!"
- **Points**: 50

### Task 6: Hidden Basement

- **ID**: `TASK_006`
- **QR Code**: `QR_BASEMENT_006`
- **Name**: "Hidden Basement"
- **Description**: "Descend into darkness. The basement holds forgotten treasures."
- **Points**: 40

### Task 7: Cafeteria Hub

- **ID**: `TASK_007`
- **QR Code**: `QR_CAFE_007`
- **Name**: "Cafeteria Hub"
- **Description**: "Where everyone gathers. Fuel up before your next challenge!"
- **Points**: 15

### Task 8: Art Gallery

- **ID**: `TASK_008`
- **QR Code**: `QR_ARTGALLERY_008`
- **Name**: "Art Gallery"
- **Description**: "Beauty surrounds you. Appreciate the creativity on display."
- **Points**: 35

### Task 9: Tech Lab

- **ID**: `TASK_009`
- **QR Code**: `QR_TECHLAB_009`
- **Name**: "Tech Lab"
- **Description**: "Innovation happens here. You've discovered the heart of technology."
- **Points**: 45

### Task 10: Secret Passage

- **ID**: `TASK_010`
- **QR Code**: `QR_SECRET_010`
- **Name**: "Secret Passage"
- **Description**: "Only the most observant find this. You've uncovered the secret passage!"
- **Points**: 100

**Total Possible Points**: 370

## Technical Specifications

### Mobile Optimization

- **Target Devices**: iOS and Android smartphones
- **Camera Access**: Requires HTTPS (localhost exception for dev)
- **Scan Rate**: 10-15 FPS for battery/performance optimization
- **Portrait Mode**: Primary orientation (landscape supported)
- **Responsive Design**: Uses dvh viewport units for iOS Safari compatibility

### QR Code Requirements

- **Format**: Standard QR codes encoding task-specific strings
- **Print Size**: Minimum 2cm x 2cm for reliable mobile scanning
- **Contrast**: High contrast black-on-white for best results
- **Placement**: Physical locations around venue at varied heights/positions

### State Management

#### Global Store (Shared)

```typescript
{
  tasks: Record<string, { id, qrCode, name, description, points }>,
  playerProgress: Record<clientId, { scannedTasks: string[], totalPoints: number }>
}
```

#### Player Store (Local)

```typescript
{
  currentView: 'lobby' | 'scanner' | 'task-list' | 'connections';
}
```

### Game Modes

- **Player Mode**: Mobile camera scanner + task list
- **Host Mode**: Start/stop controls + player monitoring
- **Presenter Mode**: Live leaderboard with top 3 podium + full rankings

## Future Enhancements

- Time limits per game session
- Bonus points for speed (first to scan specific tasks)
- Team mode with shared progress
- Hint system for difficult-to-find QR codes
- Photo upload requirement for task verification
- Progressive task unlocking (must complete Task 1 before Task 2, etc.)
