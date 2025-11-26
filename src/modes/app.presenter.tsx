import { config } from '@/config';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useGlobalController } from '@/hooks/useGlobalController';
import { generateLink } from '@/kit/generate-link';
import { HostPresenterLayout } from '@/layouts/host-presenter';
import { kmClient } from '@/services/km-client';
import { globalStore } from '@/state/stores/global-store';
import { KmPodiumTable, KmQrCode } from '@kokimoki/shared';
import * as React from 'react';
import { useSnapshot } from 'valtio';

const App: React.FC = () => {
	const { title } = config;
	const { players, playerProgress, started } = useSnapshot(globalStore.proxy);

	useGlobalController();
	useDocumentTitle(title);

	if (kmClient.clientContext.mode !== 'presenter') {
		throw new Error('App presenter rendered in non-presenter mode');
	}

	const playerLink = generateLink(kmClient.clientContext.playerCode, {
		mode: 'player'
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
		.filter((player) => player.name && typeof player.score === 'number') // Remove invalid entries
		.sort((a, b) => b.score - a.score); // Sort by score descending

	const topThree = leaderboardData.slice(0, 3);

	// Debug logging
	React.useEffect(() => {
		if (started && topThree.length > 0) {
			console.log('[Presenter] Top three players:', topThree);
		}
	}, [started, topThree]);

	return (
		<HostPresenterLayout.Root>
			<HostPresenterLayout.Header>
				<div className="text-sm opacity-70">{config.presenterLabel}</div>
			</HostPresenterLayout.Header>

			<HostPresenterLayout.Main>
				{!started && (
					<div className="rounded-lg border border-gray-200 bg-white shadow-md">
						<div className="flex flex-col gap-2 p-6">
							<h2 className="text-xl font-bold">{config.playerLinkLabel}</h2>
							<KmQrCode data={playerLink} size={200} interactive={false} />

							<a
								href={playerLink}
								target="_blank"
								rel="noreferrer"
								className="break-all text-blue-600 underline hover:text-blue-700"
							>
								{config.playerLinkLabel}
							</a>
						</div>
					</div>
				)}

				{started && (
					<div className="rounded-lg border border-gray-200 bg-white shadow-md">
						<div className="p-6">
							<h2 className="mb-6 text-center text-3xl font-bold">
								{config.leaderboardTitle}
							</h2>

							{leaderboardData.length === 0 ? (
								<div className="py-8 text-center text-gray-500">
									{config.leaderboardNoPlayers}
								</div>
							) : (
								<>
									{/* Top 3 Podium */}
									{topThree.length > 0 && (
										<div className="mb-8">
											<KmPodiumTable
												entries={topThree
													.filter(
														(player) =>
															player.name &&
															typeof player.score === 'number' &&
															!isNaN(player.score)
													)
													.map((player) => ({
														name: player.name,
														score: player.score
													}))}
											/>
										</div>
									)}

									{/* Full Rankings Table */}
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
														<td className="px-4 py-3 font-medium">
															{player.name}
														</td>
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
								</>
							)}
						</div>
					</div>
				)}
			</HostPresenterLayout.Main>
		</HostPresenterLayout.Root>
	);
};

export default App;
