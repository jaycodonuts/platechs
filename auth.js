const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noMessage = document.getElementById("noMessage");
const yesModal = new bootstrap.Modal(document.getElementById("yesModal"));

let noClicks = 0;

yesBtn.addEventListener("click", () => {
	yesModal.show();
});

noBtn.addEventListener("click", () => {
	noClicks += 1;
	noMessage.textContent = "Wrong answer 😜 Try again!";

	// Move the NO button to a random spot within its container.
	const container = noBtn.closest(".question-section");
	const bounds = container.getBoundingClientRect();
	const btnBounds = noBtn.getBoundingClientRect();

	const maxX = bounds.width - btnBounds.width - 16;
	const maxY = bounds.height - btnBounds.height - 16;

	const randomX = Math.max(0, Math.floor(Math.random() * maxX));
	const randomY = Math.max(0, Math.floor(Math.random() * maxY));

	noBtn.style.position = "relative";
	noBtn.style.left = `${randomX}px`;
	noBtn.style.top = `${randomY}px`;

	// Shrink slightly each time NO is clicked (up to a limit).
	const shrinkScale = Math.max(0.65, 1 - noClicks * 0.07);
	noBtn.style.transform = `scale(${shrinkScale})`;
});

noBtn.addEventListener("mouseenter", () => {
	const currentScale = yesBtn.dataset.scale ? Number(yesBtn.dataset.scale) : 1;
	const nextScale = Math.min(1.25, currentScale + 0.03);
	yesBtn.dataset.scale = String(nextScale);
	yesBtn.style.transform = `scale(${nextScale})`;
});
