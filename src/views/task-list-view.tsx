import { config } from '@/config';
import { kmClient } from '@/services/km-client';
import { playerActions } from '@/state/actions/player-actions';
import { globalStore } from '@/state/stores/global-store';
import { cn } from '@/utils/cn';
import { Check, Lock } from 'lucide-react';
import * as React from 'react';
import { useSnapshot } from 'valtio';

export const TaskListView: React.FC = () => {
	const { tasks, playerProgress } = useSnapshot(globalStore.proxy);
	const myProgress = playerProgress[kmClient.id] || {
		scannedTasks: [],
		totalPoints: 0
	};

	// Sort tasks by ID
	const sortedTasks = Object.values(tasks).sort((a, b) =>
		a.id.localeCompare(b.id)
	);

	const completedCount = myProgress.scannedTasks.length;
	const totalCount = sortedTasks.length;
	const totalPossiblePoints = sortedTasks.reduce(
		(sum, task) => sum + task.points,
		0
	);

	return (
		<div className="flex w-full max-w-screen-sm flex-col gap-4">
			{/* Header Card */}
			<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md">
				<h1 className="mb-4 text-2xl font-bold">{config.taskListTitle}</h1>

				{/* Progress Stats */}
				<div className="mb-4 grid grid-cols-2 gap-4">
					<div className="rounded-lg bg-blue-50 p-4">
						<p className="text-sm text-blue-600">{config.taskListYourScore}</p>
						<p className="text-2xl font-bold text-blue-900">
							{myProgress.totalPoints}
						</p>
					</div>
					<div className="rounded-lg bg-gray-50 p-4">
						<p className="text-sm text-gray-600">
							{config.taskListTotalPoints}
						</p>
						<p className="text-2xl font-bold text-gray-900">
							{totalPossiblePoints}
						</p>
					</div>
				</div>

				{/* Completion Progress */}
				<div className="mb-2">
					<div className="mb-1 flex items-center justify-between text-sm">
						<span className="font-medium text-gray-700">
							{config.taskListCompleted}
						</span>
						<span className="text-gray-600">
							{completedCount} / {totalCount}
						</span>
					</div>
					<div className="h-2 overflow-hidden rounded-full bg-gray-200">
						<div
							className="h-full bg-green-500 transition-all duration-500"
							style={{
								width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`
							}}
						/>
					</div>
				</div>
			</div>

			{/* Task List */}
			<div className="space-y-3">
				{sortedTasks.length === 0 ? (
					<div className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-500">
						{config.loading}
					</div>
				) : (
					sortedTasks.map((task) => {
						const isCompleted = myProgress.scannedTasks.includes(task.qrCode);

						return (
							<div
								key={task.id}
								className={cn(
									'rounded-lg border p-4 shadow-sm transition-all',
									isCompleted
										? 'border-green-200 bg-green-50'
										: 'border-gray-200 bg-white'
								)}
							>
								<div className="flex items-start gap-3">
									{/* Status Icon */}
									<div
										className={cn(
											'mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full',
											isCompleted
												? 'bg-green-500 text-white'
												: 'bg-gray-200 text-gray-400'
										)}
									>
										{isCompleted ? (
											<Check className="h-5 w-5" />
										) : (
											<Lock className="h-5 w-5" />
										)}
									</div>

									{/* Task Info */}
									<div className="flex-1">
										<h3
											className={cn(
												'mb-1 font-semibold',
												isCompleted ? 'text-green-900' : 'text-gray-900'
											)}
										>
											{task.name}
										</h3>
										{isCompleted ? (
											<p className="mb-2 text-sm text-green-700">
												{task.description}
											</p>
										) : (
											<p className="mb-2 text-sm text-gray-500">
												Scan QR code to unlock
											</p>
										)}
										<div
											className={cn(
												'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
												isCompleted
													? 'bg-green-200 text-green-800'
													: 'bg-gray-200 text-gray-700'
											)}
										>
											{task.points} {config.leaderboardPoints}
										</div>
									</div>
								</div>
							</div>
						);
					})
				)}

				{sortedTasks.length > 0 && completedCount === 0 && (
					<div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-center text-sm text-blue-800">
						{config.taskListNoTasks}
					</div>
				)}
			</div>

			{/* Back to Scanner Button */}
			<button
				onClick={() => playerActions.setCurrentView('scanner')}
				className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
			>
				{config.menuScanner}
			</button>
		</div>
	);
};
