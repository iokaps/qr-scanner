import { config } from '@/config';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useGlobalController } from '@/hooks/useGlobalController';
import { generateLink } from '@/kit/generate-link';
import { HostPresenterLayout } from '@/layouts/host-presenter';
import { kmClient } from '@/services/km-client';
import { globalStore } from '@/state/stores/global-store';
import { SharedStateView } from '@/views/shared-state-view';
import { KmQrCode } from '@kokimoki/shared';
import * as React from 'react';
import { useSnapshot } from 'valtio';

const App: React.FC = () => {
	useGlobalController();
	const { title } = config;
	const { players, playerProgress, started } = useSnapshot(globalStore.proxy);
	useDocumentTitle(title);

	if (kmClient.clientContext.mode !== 'host') {
		throw new Error('App host rendered in non-host mode');
	}

	const playerLink = generateLink(kmClient.clientContext.playerCode, {
		mode: 'player'
	});

	const presenterLink = generateLink(kmClient.clientContext.presenterCode, {
		mode: 'presenter',
		playerCode: kmClient.clientContext.playerCode
	});

	// Build leaderboard data
	const leaderboardData = Object.entries(players)
		.map(([clientId, player]) => {
			const progress = playerProgress[clientId] || {
				scannedTasks: [],
				totalPoints: 0
			};

			return {
				name: player.name || '',
				score:
					typeof progress.totalPoints === 'number' ? progress.totalPoints : 0,
				tasksCompleted: progress.scannedTasks?.length || 0
			};
		})
		.filter((player) => player.name && typeof player.score === 'number')
		.sort((a, b) => b.score - a.score);

	return (
		<HostPresenterLayout.Root>
			<HostPresenterLayout.Header>
				<div className="text-sm opacity-70">{config.hostLabel}</div>
			</HostPresenterLayout.Header>

			<HostPresenterLayout.Main>
				<div className="rounded-lg border border-gray-200 bg-white shadow-md">
					<div className="flex flex-col gap-2 p-6">
						<h2 className="text-xl font-bold">{config.gameLinksTitle}</h2>
						<KmQrCode data={playerLink} size={200} interactive={false} />
						<div className="flex gap-2">
							<a
								href={playerLink}
								target="_blank"
								rel="noreferrer"
								className="break-all text-blue-600 underline hover:text-blue-700"
							>
								{config.playerLinkLabel}
							</a>
							|
							<a
								href={presenterLink}
								target="_blank"
								rel="noreferrer"
								className="break-all text-blue-600 underline hover:text-blue-700"
							>
								{config.presenterLinkLabel}
							</a>
						</div>
					</div>
				</div>

				<SharedStateView />

				{started && leaderboardData.length > 0 && (
					<div className="rounded-lg border border-gray-200 bg-white shadow-md">
						<div className="p-6">
							<h2 className="mb-4 text-xl font-bold">
								{config.leaderboardTitle}
							</h2>

							<div className="overflow-x-auto">
								<table className="w-full">
									<thead>
										<tr className="border-b-2 border-gray-200">
											<th className="px-4 py-3 text-left font-semibold">
												Rank
											</th>
											<th className="px-4 py-3 text-left font-semibold">
												Player
											</th>
											<th className="px-4 py-3 text-center font-semibold">
												Tasks
											</th>
											<th className="px-4 py-3 text-right font-semibold">
												Points
											</th>
										</tr>
									</thead>
									<tbody>
										{leaderboardData.map((player, index) => (
											<tr
												key={index}
												className="border-b border-gray-100 hover:bg-gray-50"
											>
												<td className="px-4 py-3 font-bold text-gray-600">
													#{index + 1}
												</td>
												<td className="px-4 py-3 font-medium">{player.name}</td>
												<td className="px-4 py-3 text-center text-gray-600">
													{player.tasksCompleted}
												</td>
												<td className="px-4 py-3 text-right font-bold text-blue-600">
													{player.score}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					</div>
				)}
			</HostPresenterLayout.Main>
		</HostPresenterLayout.Root>
	);
};

export default App;
