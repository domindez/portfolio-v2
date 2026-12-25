export function initReveal() {
	const elements = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger]');

	if (!('IntersectionObserver' in window)) {
		elements.forEach((el) => el.classList.add('is-revealed'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-revealed');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
	);

	elements.forEach((el) => observer.observe(el));
}

export function initMarquee() {
	const marquees = document.querySelectorAll<HTMLElement>('[data-marquee]');

	marquees.forEach((marquee) => {
		const speed = parseFloat(marquee.dataset.speed || '40');
		const direction = marquee.dataset.direction === 'right' ? 1 : -1;
		const track = marquee.querySelector<HTMLElement>('[data-marquee-track]');
		if (!track) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			marquee.style.overflowX = 'auto';
			return;
		}

		// Duplicate content for seamless loop
		[...track.children].forEach((child) => {
			const copy = child.cloneNode(true) as HTMLElement;
			copy.setAttribute('aria-hidden', 'true');
			track.append(copy);
		});

		let pos = 0;
		let isPaused = false;

		const onEnter = () => (isPaused = true);
		const onLeave = () => (isPaused = false);

		marquee.addEventListener('mouseenter', onEnter);
		marquee.addEventListener('mouseleave', onLeave);

		let lastTime = performance.now();
		function tick(now: number) {
			const dt = (now - lastTime) / 1000;
			lastTime = now;
			if (!isPaused) {
				pos += (direction * speed * dt);
				const halfWidth = track.scrollWidth / 2;
				if (direction === -1 && pos <= -halfWidth) pos += halfWidth;
				if (direction === 1 && pos >= 0) pos -= halfWidth;
				track.style.transform = `translate3d(${pos}px, 0, 0)`;
			}
			requestAnimationFrame(tick);
		}
		requestAnimationFrame(tick);
	});
}
