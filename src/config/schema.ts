import { z } from 'zod/v4';

export const schema = z.object({
	// translations
	title: z.string().default('My Game'),

	gameLobbyMd: z
		.string()
		.default(
			'# Waiting for game to start...\nThe game will start once the host presses the start button.'
		),
	connectionsMd: z.string().default('# Connections example'),
	sharedStateMd: z.string().default('# Shared State example'),

	players: z.string().default('Players'),
	timeElapsed: z.string().default('Time elapsed'),
	startButton: z.string().default('Start Game'),
	stopButton: z.string().default('Stop Game'),
	loading: z.string().default('Loading...'),

	menuTitle: z.string().default('Menu'),
	menuConnections: z.string().default('Connections'),
	menuGameLobby: z.string().default('Lobby'),

	playerNameTitle: z.string().default('Enter Your Name'),
	playerNamePlaceholder: z.string().default('Your name...'),
	playerNameLabel: z.string().default('Name:'),
	playerNameButton: z.string().default('Continue'),

	hostLabel: z.string().default('Host'),
	presenterLabel: z.string().default('Presenter'),

	gameLinksTitle: z.string().default('Game Links'),
	playerLinkLabel: z.string().default('Player Link'),
	presenterLinkLabel: z.string().default('Presenter Link'),

	menuAriaLabel: z.string().default('Open menu drawer'),

	// QR Scanner Game
	menuScanner: z.string().default('Scanner'),
	menuTaskList: z.string().default('Task List'),

	scannerTitle: z.string().default('Scan QR Code'),
	scannerInstructionsMd: z
		.string()
		.default(
			'Point your camera at a QR code to scan it.\n\nMake sure the code is well-lit and centered in the frame.'
		),
	scannerStartButton: z.string().default('Start Scanner'),
	scannerStopButton: z.string().default('Stop Scanner'),
	scannerScanning: z.string().default('Scanning...'),
	scannerInitializing: z.string().default('Initializing camera...'),

	scanSuccessTitle: z.string().default('Success!'),
	scanSuccessMd: z
		.string()
		.default('**You found a task!**\n\nPoints have been added to your score.'),
	scanErrorTitle: z.string().default('Invalid Code'),
	scanErrorMd: z
		.string()
		.default(
			'This QR code is not part of the game.\n\nTry scanning another code.'
		),
	scanDuplicateTitle: z.string().default('Already Scanned'),
	scanDuplicateMd: z
		.string()
		.default(
			'You already scanned this task.\n\nLook for other codes to continue!'
		),

	cameraPermissionTitle: z.string().default('Camera Permission Required'),
	cameraPermissionMd: z
		.string()
		.default(
			'This game needs access to your camera to scan QR codes.\n\nPlease allow camera access in your browser settings.'
		),
	cameraErrorTitle: z.string().default('Camera Error'),
	cameraErrorMd: z
		.string()
		.default(
			'Unable to access your camera.\n\nPlease check your browser settings and try again.'
		),

	taskListTitle: z.string().default('Task Progress'),
	taskListCompleted: z.string().default('Completed Tasks'),
	taskListRemaining: z.string().default('Remaining Tasks'),
	taskListYourScore: z.string().default('Your Score'),
	taskListTotalPoints: z.string().default('Total Possible Points'),
	taskListNoTasks: z
		.string()
		.default('No tasks completed yet. Start scanning!'),

	leaderboardTitle: z.string().default('Live Rankings'),
	leaderboardPoints: z.string().default('points'),
	leaderboardNoPlayers: z.string().default('No players yet'),

	// Task definitions
	tasks: z
		.array(
			z.object({
				id: z.string(),
				qrCode: z.string(),
				name: z.string(),
				description: z.string(),
				points: z.number()
			})
		)
		.default([
			{
				id: 'TASK_001',
				qrCode: 'QR_WELCOME_001',
				name: 'Welcome Station',
				description: 'You found the starting point! Begin your adventure here.',
				points: 10
			},
			{
				id: 'TASK_002',
				qrCode: 'QR_REDDOOR_002',
				name: 'Red Door Discovery',
				description:
					"Behind the red door lies mystery. You've uncovered the first clue!",
				points: 20
			},
			{
				id: 'TASK_003',
				qrCode: 'QR_LIBRARY_003',
				name: 'Library Archive',
				description:
					"Knowledge is power. You've located the ancient library archives.",
				points: 30
			},
			{
				id: 'TASK_004',
				qrCode: 'QR_GARDEN_004',
				name: 'Garden Sanctuary',
				description:
					"Nature's peaceful corner. Take a moment to breathe in this hidden garden.",
				points: 25
			},
			{
				id: 'TASK_005',
				qrCode: 'QR_ROOFTOP_005',
				name: 'Rooftop Vista',
				description:
					"Climb high to see far. You've reached the highest viewpoint!",
				points: 50
			},
			{
				id: 'TASK_006',
				qrCode: 'QR_BASEMENT_006',
				name: 'Hidden Basement',
				description:
					'Descend into darkness. The basement holds forgotten treasures.',
				points: 40
			},
			{
				id: 'TASK_007',
				qrCode: 'QR_CAFE_007',
				name: 'Cafeteria Hub',
				description:
					'Where everyone gathers. Fuel up before your next challenge!',
				points: 15
			},
			{
				id: 'TASK_008',
				qrCode: 'QR_ARTGALLERY_008',
				name: 'Art Gallery',
				description:
					'Beauty surrounds you. Appreciate the creativity on display.',
				points: 35
			},
			{
				id: 'TASK_009',
				qrCode: 'QR_TECHLAB_009',
				name: 'Tech Lab',
				description:
					"Innovation happens here. You've discovered the heart of technology.",
				points: 45
			},
			{
				id: 'TASK_010',
				qrCode: 'QR_SECRET_010',
				name: 'Secret Passage',
				description:
					"Only the most observant find this. You've uncovered the secret passage!",
				points: 100
			}
		])
});

export type Config = z.infer<typeof schema>;
