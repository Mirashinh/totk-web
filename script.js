const playSound = (e) => {
	const code = e.keyCode || e.target.dataset.key;
	
	const audio = document.querySelector(`audio[data-key="${code}"]`);
	const btn = document.querySelector(`.key[data-key="${code}"]`);
	
	if (!audio) return; // stop function if no audio
	audio.currentTime = 0;
	audio.play();
	btn.anim.play(0);
}

const animDur = 0.05;
[...document.querySelectorAll(".key")].forEach((btn) => {
	btn.addEventListener("pointerup", playSound);
	
	btn.anim = gsap.timeline({
		paused: true
	})
	.to(btn, {
		backgroundColor: "#32a7ff",
		scale: 1.2,
		duration: animDur * 0.3,
		ease: "none",
	})
	.to(btn, {
		backgroundColor: "#32a7ff",
		scale: 1.2,
		duration: animDur,
		ease: "none",
	}, "<")
	.to(btn, {
		backgroundColor: "rgb(0 0 0 / 20%)",
		scale: 1,
		duration: animDur * 0.7,
		ease: "none",
	})
});
window.addEventListener("keyup", playSound);