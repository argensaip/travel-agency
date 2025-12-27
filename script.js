// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
	const mobileMenuToggle = document.getElementById('mobile-menu');
	const navMenu = document.querySelector('.nav-menu');
	const navLinks = document.querySelectorAll('.nav-link');

	// 1. Toggle the menu open/close when hamburger is clicked
	mobileMenuToggle.addEventListener('click', () => {
		// Toggle the 'active' class on the navigation menu (slides it in/out via CSS)
		navMenu.classList.toggle('active');
		// Optional: Animate hamburger to 'X' (needs CSS support not included in base example for simplicity, but good practice)
		mobileMenuToggle.classList.toggle('is-active');
	});

	// 2. Close menu when a link is clicked (for single-page scrolling)
	navLinks.forEach(link => {
		link.addEventListener('click', () => {
			// If the menu is open, close it
			if (navMenu.classList.contains('active')) {
				navMenu.classList.remove('active');
				mobileMenuToggle.classList.remove('is-active');
			}
		});
	});
});