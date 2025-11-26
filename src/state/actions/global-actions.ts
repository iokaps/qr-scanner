import { config } from '@/config';
import { kmClient } from '@/services/km-client';
import { globalStore } from '../stores/global-store';

export const globalActions = {
	async startGame() {
		await kmClient.transact([globalStore], ([globalState]) => {
			globalState.started = true;
			globalState.startTimestamp = kmClient.serverTimestamp();

			// Always initialize tasks from config to ensure they have all properties
			config.tasks.forEach((task) => {
				globalState.tasks[task.id] = {
					id: task.id,
					qrCode: task.qrCode,
					name: task.name,
					question: task.question,
					answers: [...task.answers],
					correctAnswer: task.correctAnswer,
					points: task.points
				};
			});
		});
	},

	async stopGame() {
		await kmClient.transact([globalStore], ([globalState]) => {
			globalState.started = false;
			globalState.startTimestamp = 0;
		});
	}
};
