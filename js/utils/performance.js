/**
 * PERFORMANCE MONITOR
 * Tracks FPS and automatically adjusts quality settings
 * Uses Stats.js for visual FPS display
 */
const PerformanceMonitor = {
	// Stats.js instance (FPS counter in top-left)
	stats: null,

	// Current performance metrics
	metrics: {
		fps: 60,
		frameTime: 0,
		memory: 0,
	},

	// Current quality level
	qualityLevel: "high", // 'high', 'medium', or 'low'

	// DOM elements for custom performance display
	qualityDisplay: null,
	fpsDisplay: null,

	/**
	 * Initialize performance monitoring
	 * Sets up Stats.js and custom performance display
	 * @returns {PerformanceMonitor} Returns self for method chaining
	 */
	init() {
		// Initialize Stats.js FPS monitor
		this.stats = new Stats();
		this.stats.showPanel(0); // 0 = FPS, 1 = ms per frame, 2 = memory
		this.stats.dom.style.position = "fixed";
		this.stats.dom.style.top = "0px";
		this.stats.dom.style.left = "0px";
		this.stats.dom.style.zIndex = "1000";
		document.body.appendChild(this.stats.dom);

		// Get custom performance display elements
		this.qualityDisplay = document.getElementById("quality-level");
		this.fpsDisplay = document.getElementById("fps-counter");

		// Start performance monitoring loop
		this.startMonitoring();

		return this;
	},

	/**
	 * Begin frame measurement
	 * Call this at the start of each animation frame
	 */
	begin() {
		if (this.stats) {
			this.stats.begin();
		}
	},

	/**
	 * End frame measurement
	 * Call this at the end of each animation frame
	 */
	end() {
		if (this.stats) {
			this.stats.end();
		}

		// Update custom FPS display
		if (this.fpsDisplay) {
			// Get FPS from stats (it's stored in stats.fps property after update)
			const currentFPS = Math.round(1000 / this.stats.ms);
			this.fpsDisplay.textContent = currentFPS;
		}
	},

	/**
	 * Monitor performance and automatically adjust quality
	 * Runs every 2 seconds to check if quality adjustment needed
	 */
	startMonitoring() {
		setInterval(() => {
			// Get current FPS from Stats.js
			const currentFPS = Math.round(1000 / this.stats.ms);
			this.metrics.fps = currentFPS;

			// Adaptive quality adjustment based on FPS
			// Low FPS = reduce quality for better performance
			// High FPS = increase quality for better visuals

			if (
				currentFPS < PERFORMANCE_CONFIG.LOW_FPS_THRESHOLD &&
				this.qualityLevel !== "low"
			) {
				this.setQuality("low");
				console.log("Performance: Switching to LOW quality");
			} else if (
				currentFPS < PERFORMANCE_CONFIG.MEDIUM_FPS_THRESHOLD &&
				currentFPS >= PERFORMANCE_CONFIG.LOW_FPS_THRESHOLD &&
				this.qualityLevel === "high"
			) {
				this.setQuality("medium");
				console.log("Performance: Switching to MEDIUM quality");
			} else if (
				currentFPS >= PERFORMANCE_CONFIG.HIGH_FPS_THRESHOLD &&
				this.qualityLevel !== "high"
			) {
				this.setQuality("high");
				console.log("Performance: Switching to HIGH quality");
			}
		}, PERFORMANCE_CONFIG.MONITOR_INTERVAL);
	},

	/**
	 * Set quality level and update all particle systems
	 * @param {string} level - Quality level: 'high', 'medium', or 'low'
	 */
	setQuality(level) {
		this.qualityLevel = level;
		const preset = QUALITY_PRESETS[level.toUpperCase()];

		// Update configuration with quality preset values
		GALAXY_CONFIG.PARTICLE_COUNT = preset.GALAXY_PARTICLES;
		GALAXY_CONFIG.PARTICLE_SIZE = preset.GALAXY_SIZE;

		FIREWORKS_CONFIG.PARTICLE_COUNT = preset.FIREWORKS_PARTICLES;
		FIREWORKS_CONFIG.PARTICLE_SIZE = preset.FIREWORKS_SIZE;

		MORPHING_CONFIG.PARTICLE_COUNT = preset.MORPHING_PARTICLES;
		MORPHING_CONFIG.PARTICLE_SIZE = preset.MORPHING_SIZE;

		// Update quality display
		if (this.qualityDisplay) {
			this.qualityDisplay.textContent =
				level.charAt(0).toUpperCase() + level.slice(1);
		}

		// Regenerate current effect with new quality settings
		switch (GUIControls.currentEffect) {
			case "galaxy":
				Galaxy.generate();
				break;
			case "morphing":
				Morphing.generate();
				break;
			// Fireworks regenerate automatically, no action needed
		}
	},

	/**
	 * Get current FPS
	 * @returns {number} Current frames per second
	 */
	getFPS() {
		return this.metrics.fps;
	},

	/**
	 * Clean up and remove Stats.js from DOM
	 */
	dispose() {
		if (this.stats && this.stats.dom) {
			document.body.removeChild(this.stats.dom);
		}
	},
};
