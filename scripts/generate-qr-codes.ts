import * as fs from 'fs';
import * as path from 'path';
import QRCode from 'qrcode';
import * as yaml from 'yaml';

/**
 * Script to generate printable QR codes for all game tasks
 * Run with: npm run generate-qr
 */

interface Task {
	id: string;
	qrCode: string;
	name: string;
	description: string;
	points: number;
}

interface Config {
	title: string;
	tasks: Task[];
}

const OUTPUT_DIR = path.join(process.cwd(), 'qr-codes');
const QR_SIZE = 400; // 400x400 pixels for high quality printing
const CONFIG_PATH = path.join(process.cwd(), 'default.config.yaml');

// Load tasks from YAML config
function loadConfig(): Config {
	const configContent = fs.readFileSync(CONFIG_PATH, 'utf-8');
	const config = yaml.parse(configContent) as Config;
	return config;
}

const config = loadConfig();

async function generateQRCodes() {
	// Create output directory if it doesn't exist
	if (!fs.existsSync(OUTPUT_DIR)) {
		fs.mkdirSync(OUTPUT_DIR, { recursive: true });
	}

	console.log(`Generating QR codes for ${config.tasks.length} tasks...`);
	console.log(`Output directory: ${OUTPUT_DIR}\n`);

	// Generate individual QR codes
	for (const task of config.tasks) {
		const filename = `${task.id}_${task.name.replace(/\s+/g, '_')}.png`;
		const filepath = path.join(OUTPUT_DIR, filename);

		try {
			await QRCode.toFile(filepath, task.qrCode, {
				width: QR_SIZE,
				margin: 2,
				color: {
					dark: '#000000',
					light: '#FFFFFF'
				},
				errorCorrectionLevel: 'M'
			});

			console.log(`✓ Generated: ${filename}`);
		} catch (error) {
			console.error(`✗ Failed to generate ${filename}:`, error);
		}
	}

	// Generate HTML page with all QR codes for printing
	const htmlContent = generatePrintableHTML();
	const htmlPath = path.join(OUTPUT_DIR, 'printable-qr-codes.html');
	fs.writeFileSync(htmlPath, htmlContent);

	console.log(`\n✓ Generated printable HTML: printable-qr-codes.html`);
	console.log(`\nTo print the QR codes:`);
	console.log(`1. Open: ${htmlPath}`);
	console.log(`2. Print from your browser (Ctrl/Cmd + P)`);
	console.log(`3. Use "Save as PDF" or print directly\n`);
	console.log(
		`Recommendation: Print on white paper with minimum 2cm x 2cm size per code`
	);
}

function generatePrintableHTML(): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>QR Scanner Game - Printable QR Codes</title>
	<style>
		* {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
		}

		body {
			font-family: 'Arial', sans-serif;
			padding: 20px;
			background: white;
		}

		.header {
			text-align: center;
			margin-bottom: 30px;
			page-break-after: avoid;
		}

		.header h1 {
			font-size: 28px;
			margin-bottom: 10px;
		}

		.header p {
			color: #666;
			font-size: 14px;
		}

		.grid {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 30px;
			max-width: 1000px;
			margin: 0 auto;
		}

		.qr-card {
			border: 2px solid #333;
			padding: 20px;
			text-align: center;
			background: white;
			page-break-inside: avoid;
			border-radius: 8px;
		}

		.qr-card img {
			width: 100%;
			max-width: 300px;
			height: auto;
			margin: 10px auto;
			display: block;
		}

		.qr-card h2 {
			font-size: 20px;
			margin-bottom: 8px;
			color: #333;
		}

		.qr-card .task-id {
			font-size: 14px;
			color: #666;
			margin-bottom: 8px;
			font-family: monospace;
		}

		.qr-card .points {
			display: inline-block;
			background: #4CAF50;
			color: white;
			padding: 6px 12px;
			border-radius: 20px;
			font-size: 14px;
			font-weight: bold;
			margin-top: 8px;
		}

		.instructions {
			max-width: 1000px;
			margin: 30px auto;
			padding: 20px;
			background: #f5f5f5;
			border-radius: 8px;
			page-break-before: always;
		}

		.instructions h2 {
			margin-bottom: 15px;
		}

		.instructions ol {
			margin-left: 20px;
		}

		.instructions li {
			margin-bottom: 10px;
			line-height: 1.6;
		}

		@media print {
			body {
				padding: 0;
			}

			.header {
				margin-bottom: 20px;
			}

			.grid {
				gap: 20px;
			}

			.qr-card {
				border: 2px solid #000;
			}

			.instructions {
				page-break-before: always;
			}
		}
	</style>
</head>
<body>
	<div class="header">
		<h1>${config.title} - QR Codes</h1>
		<p>Print these QR codes and place them around your location</p>
	</div>

	<div class="grid">
		${config.tasks
			.map(
				(task) => `
		<div class="qr-card">
			<h2>${task.name}</h2>
			<div class="task-id">${task.id}</div>
			<img src="./${task.id}_${task.name.replace(/\s+/g, '_')}.png" alt="${task.name} QR Code" />
			<div class="points">${task.points} points</div>
		</div>
		`
			)
			.join('')}
	</div>

	<div class="instructions">
		<h2>Setup Instructions</h2>
		<ol>
			<li><strong>Print this page:</strong> Use your browser's print function (Ctrl/Cmd + P) and save as PDF or print directly.</li>
			<li><strong>Cut out QR codes:</strong> Each QR code should be at least 2cm x 2cm for reliable mobile scanning.</li>
			<li><strong>Place around location:</strong> Hide or display QR codes at various locations based on task descriptions:
				<ul style="margin-top: 10px; margin-left: 20px;">
					${config.tasks
						.map(
							(task) =>
								`<li><strong>${task.name}:</strong> ${task.description}</li>`
						)
						.join('')}
				</ul>
			</li>
			<li><strong>Test scanning:</strong> Use your phone's camera or the game to verify each QR code scans correctly.</li>
			<li><strong>Start the game:</strong> Players will scan these codes with their mobile devices to earn points!</li>
		</ol>
	</div>
</body>
</html>`;
}

// Run the script
generateQRCodes().catch((error) => {
	console.error('Error generating QR codes:', error);
	process.exit(1);
});
