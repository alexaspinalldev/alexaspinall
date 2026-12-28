// Turns the skill wheel one chamber at a time. Hovering holds it still
const banner = document.getElementById('skillBanner')!
const chambers = banner.querySelectorAll('.chamber')

let turn = 0

function nextSkill() {
	if (document.hidden || banner.matches(':hover')) return
	turn++ // Keeps counting up so the wheel never spins backwards to the start
	banner.style.setProperty('--turn', String(turn))
	const count = chambers.length
	const current = turn % count
	chambers.forEach((chamber, i) => {
		chamber.classList.toggle('active', i === current)
		chamber.classList.toggle(
			'near',
			i === (current + 1) % count || i === (current + count - 1) % count
		)
	})
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
	setInterval(nextSkill, 4000)
}
