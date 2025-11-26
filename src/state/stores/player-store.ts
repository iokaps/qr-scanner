import { kmClient } from '@/services/km-client';

export interface PlayerState {
	name: string;
	currentView:
		| 'lobby'
		| 'shared-state'
		| 'connections'
		| 'scanner'
		| 'task-list';
	scannerError: string;
	lastScannedCode: string;
}

const initialState: PlayerState = {
	name: '',
	currentView: 'lobby',
	scannerError: '',
	lastScannedCode: ''
};

export const playerStore = kmClient.localStore<PlayerState>(
	'player',
	initialState
);
