import { config } from '@/config';
import { kmClient } from '@/services/km-client';
import { globalStore } from '../stores/global-store';

export const globalActions = {
	async startGame() {
		await kmClient.transact([globalStore], ([globalState]) => {
			globalState.started = true;
			globalState.startTimestamp = kmClient.serverTimestamp();

			// Initialize tasks from config if not already present
			if (Object.keys(globalState.tasks).length === 0) {
				config.tasks.forEach((task) => {
					globalState.tasks[task.id] = {
						id: task.id,
						qrCode: task.qrCode,
						name: task.name,
						description: task.description,
						points: task.points
					};
				});
			}
		});
	},

	async stopGame() {
		await kmClient.transact([globalStore], ([globalState]) => {
			globalState.started = false;
			globalState.startTimestamp = 0;
		});
	}
};
