import { config } from '@/config';
import { playerActions } from '@/state/actions/player-actions';
import { globalStore } from '@/state/stores/global-store';
import { playerStore } from '@/state/stores/player-store';
import { cn } from '@/utils/cn';
import { CheckCircle2, XCircle } from 'lucide-react';
import * as React from 'react';
import { useSnapshot } from 'valtio';

export const QuizView: React.FC = () => {
	const { tasks } = useSnapshot(globalStore.proxy);
	const { currentTaskId } = useSnapshot(playerStore.proxy);
	const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(
		null
	);
	const [showResult, setShowResult] = React.useState(false);
	const [isCorrect, setIsCorrect] = React.useState(false);

	const task = tasks[currentTaskId];

	// Debug logging
	React.useEffect(() => {
		console.log('[Quiz View] Current task ID:', currentTaskId);
		console.log('[Quiz View] Available tasks:', Object.keys(tasks));
		console.log('[Quiz View] Task found:', task);
	}, [currentTaskId, tasks, task]);

	React.useEffect(() => {
		// Reset state when task changes
		setSelectedAnswer(null);
		setShowResult(false);
		setIsCorrect(false);
	}, [currentTaskId]);

	if (
		!currentTaskId ||
		!task ||
		!task.answers ||
		!Array.isArray(task.answers) ||
		task.answers.length !== 4
	) {
		console.log('[Quiz View] Validation failed:', {
			currentTaskId,
			hasTask: !!task,
			hasAnswers: !!task?.answers,
			isArray: Array.isArray(task?.answers),
			answersLength: task?.answers?.length,
			taskKeys: task ? Object.keys(task) : []
		});

		return (
			<div className="flex w-full max-w-screen-sm flex-col gap-4">
				<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md">
					<p className="mb-2 font-semibold text-gray-900">Task not found</p>
					<p className="mb-4 text-gray-600">
						{!currentTaskId
							? 'No task ID provided. Please scan a QR code again.'
							: !task
								? `Task "${currentTaskId}" not found in the game. Please scan a valid QR code.`
								: 'Task data is incomplete. Please try scanning again.'}
					</p>
					<button
						onClick={() => playerActions.setCurrentView('scanner')}
						className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
					>
						Back to Scanner
					</button>
				</div>
			</div>
		);
	}

	const handleAnswerSelect = (answerIndex: number) => {
		if (showResult) return; // Prevent changing answer after submission
		setSelectedAnswer(answerIndex);
	};

	const handleSubmit = async () => {
		if (selectedAnswer === null) return;

		const correct = selectedAnswer === task.correctAnswer;
		setIsCorrect(correct);
		setShowResult(true);

		// Only award points if correct
		if (correct) {
			await playerActions.scanTask(task.qrCode);
		}
	};

	const handleContinue = () => {
		playerActions.setCurrentView('scanner');
	};

	return (
		<div className="flex w-full max-w-screen-sm flex-col gap-4">
			<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md">
				{/* Task Header */}
				<div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
					<h2 className="mb-2 text-sm font-semibold text-blue-600 uppercase">
						{task.name}
					</h2>
					<h1 className="text-2xl font-bold text-gray-900">{task.question}</h1>
				</div>

				{/* Answer Options */}
				{!showResult && (
					<div className="mb-6 space-y-3">
						{task.answers.map((answer, index) => {
							const answerColors = [
								'hover:border-purple-300 hover:bg-purple-50',
								'hover:border-green-300 hover:bg-green-50',
								'hover:border-amber-300 hover:bg-amber-50',
								'hover:border-pink-300 hover:bg-pink-50'
							];
							const selectedColors = [
								'border-purple-500 bg-purple-100 text-purple-900',
								'border-green-500 bg-green-100 text-green-900',
								'border-amber-500 bg-amber-100 text-amber-900',
								'border-pink-500 bg-pink-100 text-pink-900'
							];

							return (
								<button
									key={index}
									onClick={() => handleAnswerSelect(index)}
									className={cn(
										'flex w-full items-center rounded-lg border-2 p-4 text-left font-medium transition-all',
										selectedAnswer === index
											? selectedColors[index]
											: `border-gray-200 bg-white text-gray-900 ${answerColors[index]}`
									)}
								>
									<span
										className={cn(
											'mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
											selectedAnswer === index
												? 'bg-white/50'
												: 'bg-gray-100 text-gray-600'
										)}
									>
										{String.fromCharCode(65 + index)}
									</span>
									<span className="flex-1">{answer}</span>
								</button>
							);
						})}
					</div>
				)}

				{/* Result Display */}
				{showResult && (
					<div className="mb-6">
						<div
							className={cn(
								'mb-4 rounded-lg border-2 p-6',
								isCorrect
									? 'border-green-200 bg-green-50'
									: 'border-red-200 bg-red-50'
							)}
						>
							<div className="flex items-center gap-3">
								{isCorrect ? (
									<div className="rounded-full bg-green-200 p-2">
										<CheckCircle2 className="h-8 w-8 text-green-600" />
									</div>
								) : (
									<div className="rounded-full bg-red-200 p-2">
										<XCircle className="h-8 w-8 text-red-600" />
									</div>
								)}
								<div>
									<h3
										className={cn(
											'text-xl font-bold',
											isCorrect ? 'text-green-900' : 'text-red-900'
										)}
									>
										{isCorrect ? 'Correct!' : 'Incorrect'}
									</h3>
									{isCorrect && (
										<p className="font-semibold text-green-800">
											+{task.points} {config.leaderboardPoints}
										</p>
									)}
								</div>
							</div>
						</div>

						{/* Show correct answer if wrong */}
						{!isCorrect && (
							<div className="mb-4 rounded-lg border-2 border-green-300 bg-green-50 p-4">
								<p className="mb-2 text-sm font-semibold text-green-900">
									Correct Answer:
								</p>
								<p className="font-medium text-green-800">
									<span className="mr-2 inline-block rounded-full bg-green-200 px-2.5 py-0.5 text-sm font-bold">
										{String.fromCharCode(65 + task.correctAnswer)}
									</span>
									{task.answers[task.correctAnswer]}
								</p>
							</div>
						)}

						{/* Show selected answer if wrong */}
						{!isCorrect && selectedAnswer !== null && (
							<div className="mb-4 rounded-lg border-2 border-red-300 bg-red-50 p-4">
								<p className="mb-2 text-sm font-semibold text-red-900">
									Your Answer:
								</p>
								<p className="font-medium text-red-800">
									<span className="mr-2 inline-block rounded-full bg-red-200 px-2.5 py-0.5 text-sm font-bold">
										{String.fromCharCode(65 + selectedAnswer)}
									</span>
									{task.answers[selectedAnswer]}
								</p>
							</div>
						)}
					</div>
				)}

				{/* Action Buttons */}
				{!showResult ? (
					<button
						onClick={handleSubmit}
						disabled={selectedAnswer === null}
						className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white shadow-md hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-50"
					>
						Submit Answer
					</button>
				) : (
					<button
						onClick={handleContinue}
						className={cn(
							'w-full rounded-lg px-4 py-3 font-semibold text-white shadow-md',
							isCorrect
								? 'bg-green-600 hover:bg-green-700'
								: 'bg-blue-600 hover:bg-blue-700'
						)}
					>
						{isCorrect ? 'Continue Scanning' : 'Try Another Task'}
					</button>
				)}
			</div>

			{/* Back to Scanner Link */}
			{!showResult && (
				<button
					onClick={() => playerActions.setCurrentView('scanner')}
					className="text-center text-sm text-gray-600 hover:text-gray-900"
				>
					Cancel and return to scanner
				</button>
			)}
		</div>
	);
};
