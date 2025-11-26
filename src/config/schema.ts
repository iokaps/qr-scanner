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

	// Task definitions (quiz questions)
	tasks: z
		.array(
			z.object({
				id: z.string(),
				qrCode: z.string(),
				name: z.string(),
				question: z.string(),
				answers: z.array(z.string()).length(4),
				correctAnswer: z.number().min(0).max(3),
				points: z.number()
			})
		)
		.default([
			{
				id: 'TASK_001',
				qrCode: 'QR_WELCOME_001',
				name: 'Welcome Station',
				question: 'What is the capital of France?',
				answers: ['London', 'Paris', 'Berlin', 'Madrid'],
				correctAnswer: 1,
				points: 10
			},
			{
				id: 'TASK_002',
				qrCode: 'QR_REDDOOR_002',
				name: 'Red Door Discovery',
				question: 'How many continents are there on Earth?',
				answers: ['5', '6', '7', '8'],
				correctAnswer: 2,
				points: 20
			},
			{
				id: 'TASK_003',
				qrCode: 'QR_LIBRARY_003',
				name: 'Library Archive',
				question: 'What is the largest planet in our solar system?',
				answers: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
				correctAnswer: 2,
				points: 30
			},
			{
				id: 'TASK_004',
				qrCode: 'QR_GARDEN_004',
				name: 'Garden Sanctuary',
				question: 'Which ocean is the largest?',
				answers: [
					'Atlantic Ocean',
					'Indian Ocean',
					'Arctic Ocean',
					'Pacific Ocean'
				],
				correctAnswer: 3,
				points: 25
			},
			{
				id: 'TASK_005',
				qrCode: 'QR_ROOFTOP_005',
				name: 'Rooftop Vista',
				question: 'Who painted the Mona Lisa?',
				answers: [
					'Vincent van Gogh',
					'Pablo Picasso',
					'Leonardo da Vinci',
					'Michelangelo'
				],
				correctAnswer: 2,
				points: 50
			},
			{
				id: 'TASK_006',
				qrCode: 'QR_BASEMENT_006',
				name: 'Hidden Basement',
				question: 'What is the smallest country in the world?',
				answers: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'],
				correctAnswer: 1,
				points: 40
			},
			{
				id: 'TASK_007',
				qrCode: 'QR_CAFE_007',
				name: 'Cafeteria Hub',
				question: 'How many legs does a spider have?',
				answers: ['6', '8', '10', '12'],
				correctAnswer: 1,
				points: 15
			},
			{
				id: 'TASK_008',
				qrCode: 'QR_ARTGALLERY_008',
				name: 'Art Gallery',
				question: 'What is the chemical symbol for gold?',
				answers: ['Go', 'Gd', 'Au', 'Ag'],
				correctAnswer: 2,
				points: 35
			},
			{
				id: 'TASK_009',
				qrCode: 'QR_TECHLAB_009',
				name: 'Tech Lab',
				question: 'In which year did World War II end?',
				answers: ['1943', '1944', '1945', '1946'],
				correctAnswer: 2,
				points: 45
			},
			{
				id: 'TASK_010',
				qrCode: 'QR_SECRET_010',
				name: 'Secret Passage',
				question: 'What is the speed of light in a vacuum?',
				answers: [
					'299,792 km/s',
					'199,792 km/s',
					'399,792 km/s',
					'99,792 km/s'
				],
				correctAnswer: 0,
				points: 100
			}
		])
});

export type Config = z.infer<typeof schema>;
