/**
 * LOADING SCREEN MANAGER
 * Displays progress during initialization
 * Provides smooth fade-out when loading complete
 */
const Loader = {
	// DOM element references
	overlay: null,
	progressBar: null,
	progressText: null,

	// Loading progress tracking
	totalItems: 4, // Number of initialization steps (scene + 3 effects)
	loadedItems: 0,

	/**
	 * Initialize loading screen
	 * Gets references to DOM elements created in HTML
	 * @returns {Loader} Returns self for method chaining
	 */
	init() {
		// Get DOM elements
		this.overlay = document.getElementById("loading-overlay");
		this.progressBar = document.getElementById("progress-bar");
		this.progressText = document.getElementById("progress-text");

		return this;
	},

	/**
	 * Update loading progress
	 * Called after each initialization step completes
	 * @param {number} increment - How much to increment (default: 1)
	 */
	updateProgress(increment = 1) {
		this.loadedItems += increment;

		// Calculate percentage (0-100)
		const percentage = Math.round((this.loadedItems / this.totalItems) * 100);

		// Update progress bar width with smooth animation
		if (this.progressBar) {
			this.progressBar.style.width = `${percentage}%`;
		}

		// Update progress text
		if (this.progressText) {
			this.progressText.textContent = `Loading... ${percentage}%`;
		}

		// Hide overlay when fully loaded
		if (this.loadedItems >= this.totalItems) {
			// Small delay before hiding for smooth UX
			setTimeout(() => this.hide(), 500);
		}
	},

	/**
	 * Hide loading overlay with fade-out animation
	 */
	hide() {
		if (this.overlay) {
			// Trigger CSS transition
			this.overlay.style.opacity = "0";

			// Remove from layout after fade completes
			setTimeout(() => {
				this.overlay.style.display = "none";
			}, 500);
		}
	},

	/**
	 * Show loading overlay
	 * Used when switching effects if needed
	 */
	show() {
		if (this.overlay) {
			this.overlay.style.display = "flex";
			this.overlay.style.opacity = "1";
		}
	},

	/**
	 * Reset progress to start
	 * Used when reinitializing
	 */
	reset() {
		this.loadedItems = 0;
		if (this.progressBar) {
			this.progressBar.style.width = "0%";
		}
		if (this.progressText) {
			this.progressText.textContent = "Loading... 0%";
		}
	},
};
