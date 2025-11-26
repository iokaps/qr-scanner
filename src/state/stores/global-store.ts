import { kmClient } from '@/services/km-client';

export interface Task {
	id: string;
	qrCode: string;
	name: string;
	question: string;
	answers: string[];
	correctAnswer: number;
	points: number;
}

export interface PlayerProgress {
	scannedTasks: string[];
	totalPoints: number;
}

export interface GlobalState {
	controllerConnectionId: string;
	started: boolean;
	startTimestamp: number;
	players: Record<string, { name: string }>;
	tasks: Record<string, Task>;
	playerProgress: Record<string, PlayerProgress>;
}

const initialState: GlobalState = {
	controllerConnectionId: '',
	started: false,
	startTimestamp: 0,
	players: {},
	tasks: {},
	playerProgress: {}
};

export const globalStore = kmClient.store<GlobalState>('global', initialState);
