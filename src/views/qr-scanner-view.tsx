import { config } from '@/config';
import { kmClient } from '@/services/km-client';
import { playerActions } from '@/state/actions/player-actions';
import { globalStore } from '@/state/stores/global-store';
import { playerStore } from '@/state/stores/player-store';
import { cn } from '@/utils/cn';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CameraOff, Loader2 } from 'lucide-react';
import * as React from 'react';
import ReactMarkdown from 'react-markdown';
import { useSnapshot } from 'valtio';

export const QRScannerView: React.FC = () => {
	const [isScanning, setIsScanning] = React.useState(false);
	const [isInitializing, setIsInitializing] = React.useState(false);
	const [cameraError, setCameraError] = React.useState<string>('');
	const [scanFeedback, setScanFeedback] = React.useState<{
		type: 'success' | 'error' | 'duplicate';
		message: string;
		title: string;
	} | null>(null);

	const html5QrCodeRef = React.useRef<Html5Qrcode | null>(null);
	const scannerElementId = 'qr-scanner-region';

	const { tasks, playerProgress } = useSnapshot(globalStore.proxy);
	const { lastScannedCode } = useSnapshot(playerStore.proxy);

	const startScanner = React.useCallback(async () => {
		// Prevent multiple simultaneous start attempts
		if (isScanning || isInitializing) {
			console.log('[QR Scanner] Already scanning or initializing, skipping...');
			return;
		}

		console.log('[QR Scanner] Starting scanner...');
		setIsInitializing(true);
		setCameraError('');
		setScanFeedback(null);

		try {
			// Stop any existing scanner first
			if (html5QrCodeRef.current?.isScanning) {
				await html5QrCodeRef.current.stop();
			}

			if (!html5QrCodeRef.current) {
				html5QrCodeRef.current = new Html5Qrcode(scannerElementId);
			}

			// Mobile-optimized configuration with 10-15 FPS
			const qrCodeConfig = {
				fps: 12, // 12 FPS for optimal battery/performance balance
				qrbox: { width: 250, height: 250 }, // Scanning box size
				aspectRatio: 1.0, // Square aspect ratio for QR codes
				videoConstraints: {
					facingMode: 'environment' // Use back camera on mobile
				}
			};

			await html5QrCodeRef.current.start(
				{ facingMode: 'environment' },
				qrCodeConfig,
				async (decodedText) => {
					// Handle successful scan
					await handleScan(decodedText);
				},
				() => {
					// Scanning errors (ignore - these are just "no QR code found" messages)
				}
			);

			console.log('[QR Scanner] Camera started successfully');
			setIsScanning(true);
			setIsInitializing(false);
		} catch (err) {
			setIsInitializing(false);
			const error = err as Error;

			console.error('Error starting scanner:', error);
			console.error('Error details:', {
				message: error.message,
				name: error.name,
				stack: error.stack
			});

			if (
				error.message?.includes('Permission denied') ||
				error.message?.includes('NotAllowedError')
			) {
				setCameraError(config.cameraPermissionMd);
			} else if (
				error.message?.includes('NotFoundError') ||
				error.message?.includes('not found')
			) {
				setCameraError(
					'No camera found on this device. Please ensure your device has a working camera.'
				);
			} else {
				setCameraError(config.cameraErrorMd + '\n\nError: ' + error.message);
			}
		}
	}, [isScanning, isInitializing]);

	const stopScanner = React.useCallback(async () => {
		if (html5QrCodeRef.current?.isScanning) {
			try {
				await html5QrCodeRef.current.stop();
				setIsScanning(false);
			} catch (err) {
				console.error('Error stopping scanner:', err);
			}
		}
	}, []);

	// Auto-start scanner on mount (mobile-friendly)
	React.useEffect(() => {
		console.log('[QR Scanner] Component mounted, attempting auto-start...');
		// Automatically start scanner when view loads
		const timer = setTimeout(() => {
			console.log('[QR Scanner] Auto-start triggered');
			startScanner();
		}, 500); // Small delay to ensure DOM is ready

		return () => {
			clearTimeout(timer);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Only run on mount

	// Cleanup scanner on unmount
	React.useEffect(() => {
		return () => {
			console.log('[QR Scanner] Component unmounting, cleaning up...');
			if (html5QrCodeRef.current?.isScanning) {
				html5QrCodeRef.current
					.stop()
					.catch((err) => console.error('Error stopping scanner:', err));
			}
		};
	}, []);

	const handleScan = async (decodedText: string) => {
		console.log('[Scanner] Scanned QR code:', decodedText);

		// Prevent multiple scans of the same code
		if (decodedText === lastScannedCode) {
			console.log('[Scanner] Duplicate scan, ignoring');
			return;
		}

		// Find matching task by QR code
		const task = Object.values(tasks).find((t) => t.qrCode === decodedText);
		console.log('[Scanner] Task found:', task);
		console.log('[Scanner] Task details:', {
			id: task?.id,
			hasAnswers: !!task?.answers,
			isArray: Array.isArray(task?.answers),
			answersLength: task?.answers?.length,
			answers: task?.answers
		});

		if (!task) {
			// Invalid QR code (not part of the game)
			console.log('[Scanner] Invalid QR code');
			setScanFeedback({
				type: 'error',
				title: config.scanErrorTitle,
				message: config.scanErrorMd
			});

			// Clear feedback after 3 seconds
			setTimeout(() => setScanFeedback(null), 3000);
			return;
		}

		// Check if already scanned
		const progress = playerProgress[kmClient.id];
		if (progress?.scannedTasks?.includes(decodedText)) {
			console.log('[Scanner] Already scanned');
			setScanFeedback({
				type: 'duplicate',
				title: config.scanDuplicateTitle,
				message: config.scanDuplicateMd
			});
			setTimeout(() => setScanFeedback(null), 3000);
			return;
		}

		// Stop scanner and navigate to quiz view
		console.log('[Scanner] Navigating to quiz with task ID:', task.id);
		await stopScanner();
		await playerActions.setCurrentTaskAndView(task.id, 'quiz');
	};

	return (
		<div className="flex w-full max-w-screen-sm flex-col gap-4">
			<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md">
				<h1 className="mb-4 text-2xl font-bold">{config.scannerTitle}</h1>

				{/* Instructions */}
				{!isScanning && !cameraError && !isInitializing && (
					<div className="prose mb-4 max-w-none text-sm">
						<ReactMarkdown>{config.scannerInstructionsMd}</ReactMarkdown>
					</div>
				)}

				{/* Camera Error */}
				{cameraError && (
					<div className="mb-4 rounded-lg bg-red-50 p-4">
						<h3 className="mb-2 font-semibold text-red-900">
							{config.cameraErrorTitle}
						</h3>
						<div className="prose prose-sm max-w-none text-red-800">
							<ReactMarkdown>{cameraError}</ReactMarkdown>
						</div>
					</div>
				)}

				{/* Scanner Element */}
				<div className="relative mb-4">
					{/* Scanner container - always rendered for html5-qrcode */}
					<div
						id={scannerElementId}
						className={cn(
							'mx-auto w-full overflow-hidden rounded-lg',
							!isScanning && 'hidden'
						)}
						style={{
							maxWidth: '100%',
							minHeight: isScanning ? '300px' : '0'
						}}
					/>

					{/* Initializing State */}
					{isInitializing && !isScanning && (
						<div className="flex min-h-[300px] items-center justify-center rounded-lg bg-gray-100">
							<div className="text-center">
								<Loader2 className="mx-auto mb-2 h-8 w-8 animate-spin text-blue-600" />
								<p className="text-sm text-gray-600">
									{config.scannerInitializing}
								</p>
							</div>
						</div>
					)}

					{/* Not Scanning State */}
					{!isScanning && !isInitializing && !cameraError && (
						<div className="flex min-h-[300px] items-center justify-center rounded-lg bg-gray-100">
							<CameraOff className="h-16 w-16 text-gray-400" />
						</div>
					)}

					{/* Scan Feedback Overlay */}
					{scanFeedback && (
						<div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm">
							<div
								className={cn(
									'mx-4 max-w-sm rounded-lg p-6 text-white shadow-xl',
									scanFeedback.type === 'success' && 'bg-green-600',
									scanFeedback.type === 'error' && 'bg-red-600',
									scanFeedback.type === 'duplicate' && 'bg-orange-600'
								)}
							>
								<h3 className="mb-2 text-xl font-bold">{scanFeedback.title}</h3>
								<div className="prose prose-invert prose-sm max-w-none">
									<ReactMarkdown>{scanFeedback.message}</ReactMarkdown>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Control Buttons */}
				<div className="flex gap-2">
					{!isScanning && !isInitializing && (
						<button
							onClick={startScanner}
							className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
						>
							<Camera className="h-5 w-5" />
							{config.scannerStartButton}
						</button>
					)}

					{isScanning && (
						<button
							onClick={stopScanner}
							className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700"
						>
							<CameraOff className="h-5 w-5" />
							{config.scannerStopButton}
						</button>
					)}
				</div>

				{/* Scanning Status */}
				{isScanning && (
					<div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
						<div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
						{config.scannerScanning}
					</div>
				)}
			</div>

			{/* View Task List Button */}
			<button
				onClick={() => playerActions.setCurrentView('task-list')}
				className="rounded-lg border-2 border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50"
			>
				{config.menuTaskList}
			</button>
		</div>
	);
};
