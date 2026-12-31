// Turns the skill wheel one chamber at a time. Hovering holds it still
const banner = document.getElementById('skillBanner')!
const chambers = banner.querySelectorAll<HTMLElement>('.chamber')

let turn = 0

function nextSkill() {
	if (document.hidden || banner.matches(':hover')) return
	turn++ // Keeps counting up so the wheel never spins backwards to the start
	banner.style.setProperty('--turn', String(turn))
	const count = chambers.length
	const current = turn % count
	// Still hidden, so it can move to the next free spot on the wheel unseen
	chambers[(current + 1) % count].style.setProperty('--i', String(turn + 1))
	chambers.forEach((chamber, i) => {
		chamber.classList.toggle('active', i === current)
		chamber.classList.toggle(
			'near',
			i === (current + 1) % count || i === (current + count - 1) % count
		)
	})
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
	// Start counting once the first logo has rolled in
	const intro = banner.querySelector('.barrel')!.getAnimations()
	Promise.allSettled(intro.map((animation) => animation.finished)).then(() => {
		setInterval(nextSkill, 4000)
	})
}
