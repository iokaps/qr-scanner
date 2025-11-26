import { kmClient } from '@/services/km-client';

export interface PlayerState {
	name: string;
	currentView:
		| 'lobby'
		| 'shared-state'
		| 'connections'
		| 'scanner'
		| 'task-list'
		| 'quiz';
	scannerError: string;
	lastScannedCode: string;
	currentTaskId: string;
}

const initialState: PlayerState = {
	name: '',
	currentView: 'lobby',
	scannerError: '',
	lastScannedCode: '',
	currentTaskId: ''
};

export const playerStore = kmClient.localStore<PlayerState>(
	'player',
	initialState
);
