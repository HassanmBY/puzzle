const fileInput = document.getElementById("file-input");
const fileContentDisplay = document.getElementById("file-content");
const messageDisplay = document.getElementById("message");
const piecesContainer = document.querySelector("#pieces");
const gameBoard = document.querySelector("#gameBoard");
const select = document.querySelector("#size");
const startBtn = document.querySelector("#startBtn");

let startTime;
console.log(startTime);
let draggedElement = "";
let offset = {
	x: 0,
	y: 0,
};
let size = 3;

fileInput.addEventListener("change", handleFileSelection);
select.addEventListener("change", e => {
	e.preventDefault();
	size = select.value;
	document.documentElement.style.setProperty("--size", size);
});

startBtn.addEventListener("click", e => {
	e.preventDefault();
	startGame();
});

function startGame() {
	startTime = new Date().getTime();
	const dropCell = document.querySelectorAll(".drop-cell");

	dropCell.forEach(cell => {
		cell.addEventListener("dragover", e => {
			e.preventDefault();
		});

		cell.addEventListener("drop", e => {
			e.preventDefault();
			if (cell.innerHTML !== "") return;
			cell.appendChild(draggedElement);
			checkWin();
		});
	});
}

function handleFileSelection(event) {
	const file = event.target.files[0];
	fileContentDisplay.innerHTML = "";
	messageDisplay.innerHTML = "";

	if (this.files && this.files[0]) {
		let image = document.createElement("img");
		image.classList.add("referImage");

		let imageUrl = URL.createObjectURL(this.files[0]);

		console.log(imageUrl);

		image.src = imageUrl;

		fileContentDisplay.appendChild(image);

		// takes time to get executed (time = image loading time)
		image.onload = () => {
			const referImage = document.querySelector(".referImage");
			document.documentElement.style.setProperty(
				"--piece-width",
				referImage.width / size + "px"
			);
			document.documentElement.style.setProperty(
				"--piece-height",
				referImage.height / size + "px"
			);

			offset.x = referImage.width / size;
			offset.y = referImage.height / size;
			createPuzzle(imageUrl);
		};
	}
}

function createPuzzle(imageUrl) {
	const cols = size;
	const rows = size;
	const pieces = [];
	piecesContainer.innerHTML = "";

	let tracker = 0;
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const piece = document.createElement("div");
			piece.classList.add("puzzle-piece");
			piece.style.backgroundImage = `url(${imageUrl})`;
			piece.style.backgroundPosition = `-${col * offset.x}px -${row * offset.y}px`;
			piece.style.backgroundSize = `${offset.x * cols}px ${offset.y * rows}px`; // [IMPORTANT]
			piece.dataset.position = `${row}-${col}`;
			piece.draggable = true;
			piece.addEventListener("dragstart", e => {
				draggedElement = piece;
				console.log(draggedElement);
			});
			pieces.push(piece);
		}
	}

	// pieces.sort(() => Math.random() - 0.5);
	pieces.forEach(piece => piecesContainer.appendChild(piece));

	populateGameBoard();
}

function populateGameBoard() {
	for (let i = 0; i < size ** 2; i++) {
		const dropCell = document.createElement("div");
		dropCell.classList.add("drop-cell");

		gameBoard.appendChild(dropCell);
	}
}

function checkWin() {
	const piecesOnGameBoard = document.querySelectorAll(
		".gameBoard .puzzle-piece"
	);

	if (piecesOnGameBoard.length !== size ** 2) return;

	piecesOnGameBoard.forEach((piece, index) => {
		let col = Math.floor(index / size);
		let row = index % size;
		let expected = `${row}-${col}`;
		if (piece.dataset.position !== expected) return;

		let finishTime = new Date().getTime();

		let elapsedTime = finishTime - startTime;

		let minutes = Math.floor(elapsedTime / 60000);
		let seconds = Math.floor((elapsedTime % 60000) / 1000);
		let milli = Math.floor(elapsedTime % 1000);

		alert("You won ! " + `${minutes}:${seconds}:${milli}`);

		// showWinMessage();
	});
}
