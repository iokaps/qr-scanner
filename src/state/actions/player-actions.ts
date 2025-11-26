import { kmClient } from '@/services/km-client';
import { globalStore } from '../stores/global-store';
import { playerStore, type PlayerState } from '../stores/player-store';

export const playerActions = {
	async setCurrentView(view: PlayerState['currentView']) {
		await kmClient.transact([playerStore], ([playerState]) => {
			playerState.currentView = view;
		});
	},

	async setCurrentTaskAndView(
		taskId: string,
		view: PlayerState['currentView']
	) {
		await kmClient.transact([playerStore], ([playerState]) => {
			playerState.currentTaskId = taskId;
			playerState.currentView = view;
		});
	},

	async setPlayerName(name: string) {
		await kmClient.transact(
			[playerStore, globalStore],
			([playerState, globalState]) => {
				playerState.name = name;
				globalState.players[kmClient.id] = { name };
			}
		);
	},

	async scanTask(
		qrCode: string
	): Promise<'success' | 'duplicate' | 'not-found'> {
		try {
			let result: 'success' | 'duplicate' | 'not-found' = 'not-found';

			await kmClient.transact(
				[playerStore, globalStore],
				([playerState, globalState]) => {
					// Find the task by QR code
					const task = Object.values(globalState.tasks).find(
						(t) => t.qrCode === qrCode
					);

					if (!task) {
						result = 'not-found';
						return;
					}

					// Initialize player progress if not exists
					if (!globalState.playerProgress[kmClient.id]) {
						globalState.playerProgress[kmClient.id] = {
							scannedTasks: [],
							totalPoints: 0
						};
					}

					const progress = globalState.playerProgress[kmClient.id];

					// Check if already scanned
					if (progress.scannedTasks.includes(qrCode)) {
						result = 'duplicate';
						return;
					}

					// Add task to scanned list and update points
					progress.scannedTasks.push(qrCode);
					progress.totalPoints += task.points;

					// Update last scanned code in player store
					playerState.lastScannedCode = qrCode;

					result = 'success';
				}
			);

			return result;
		} catch (error) {
			console.error('Error scanning task:', error);
			return 'not-found';
		}
	}
};
