# QR Scanner Game - QR Codes

This directory contains all the generated QR codes for the game tasks.

## Files Generated

- **Individual PNG files** (10 files): High-resolution QR code images for each task
- **printable-qr-codes.html**: Print-ready HTML page with all QR codes and instructions

## How to Use

### 1. Print the QR Codes

Open `printable-qr-codes.html` in your web browser and print:

- **Option A**: Print directly to paper (recommended: white paper, color or black & white)
- **Option B**: Save as PDF first, then print

### 2. Prepare the Codes

- Each QR code should be at least **2cm x 2cm** for reliable mobile scanning
- Ensure high contrast (black on white works best)
- Avoid glossy paper that might cause glare

### 3. Place Around Location

Refer to the task descriptions to place codes strategically:

1. **TASK_001** (10 pts) - Welcome Station: Starting point
2. **TASK_002** (20 pts) - Red Door Discovery: Behind/near red door
3. **TASK_003** (30 pts) - Library Archive: Library or reading area
4. **TASK_004** (25 pts) - Garden Sanctuary: Garden or outdoor space
5. **TASK_005** (50 pts) - Rooftop Vista: Highest accessible point
6. **TASK_006** (40 pts) - Hidden Basement: Basement or lower level
7. **TASK_007** (15 pts) - Cafeteria Hub: Dining or break area
8. **TASK_008** (35 pts) - Art Gallery: Art display or decorative area
9. **TASK_009** (45 pts) - Tech Lab: Technology or computer area
10. **TASK_010** (100 pts) - Secret Passage: Hidden or hard-to-find location

### 4. Test Before Game

- Scan each QR code with your phone's camera or the game app
- Verify the code is readable from 10-30cm distance
- Adjust placement or reprinting if needed

## Regenerating QR Codes

If you modify the tasks in `default.config.yaml`, regenerate the codes:

```bash
npm run generate-qr
```

This will overwrite all files in this directory with new QR codes.

## Tips for Placement

- **Avoid direct sunlight** - can cause scanning issues
- **Secure firmly** - use tape or frames to prevent movement
- **Consider height** - place at chest/waist level for easy scanning
- **Protect from weather** - if outdoors, use lamination or protective covers
- **Make it challenging** - hide the high-point tasks in creative locations!

## Game Flow

1. Players join via mobile device and enter their name
2. Host starts the game from the host interface
3. Players automatically navigate to scanner view
4. Players scan QR codes around the location to earn points
5. Presenter screen shows live leaderboard with rankings
6. First to scan all codes or highest score wins!
