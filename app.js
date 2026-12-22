/* Ticks and "carry on where you stopped". Saved on this device only; every page works without it. */
(() => {
	const KEY = 'course-done';
	let done = [];
	try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
	const has = new Set(done);
	document.querySelectorAll('[data-step]').forEach((a) => {
		if (!has.has(a.dataset.step)) return;
		a.classList.add('done');
		const l = a.getAttribute('aria-label');
		if (l) a.setAttribute('aria-label', `${l} (done)`);
	});
	document.querySelectorAll('[data-finish]').forEach((a) => a.addEventListener('click', () => {
		has.add(a.dataset.finish);
		try { localStorage.setItem(KEY, JSON.stringify([...has])); } catch {}
	}));
	const steps = document.getElementById('steps'), start = document.getElementById('start');
	if (steps && start && has.size) {
		const next = JSON.parse(steps.textContent).find(([id]) => !has.has(id));
		const label = start.querySelector('span'), b = document.createElement('b');
		label.textContent = next ? 'Carry on: ' : 'You finished every step. Well done!';
		if (next) { b.textContent = next[1]; label.append(b); start.href = next[2]; }
	}
	// only one video talks at a time
	document.addEventListener('play', (e) => document.querySelectorAll('video').forEach((v) => v !== e.target && v.pause()), true);
})();
