/**
 * MAIN APPLICATION
 * Entry point that initializes everything and starts animation loop
 */

// Initialize loading screen
const loader = Loader.init();

// Initialize scene, camera, renderer, controls
const sceneSetup = SceneSetup.init();
loader.updateProgress(); // Scene loaded

// Initialize performance monitoring
const performanceMonitor = PerformanceMonitor.init();
loader.updateProgress(); // Performance loaded

// Initialize first effect (galaxy)
let currentEffect = Galaxy.init();
loader.updateProgress(); // Galaxy loaded

// Initialize GUI controls
const guiControls = GUIControls.init();
loader.updateProgress(); // GUI loaded

// Animation timing variables
let lastTime = 0; // Track time for delta calculation

/**
 * Main animation loop
 * Runs at ~60 FPS (or monitor refresh rate)
 * @param {number} currentTime - Current timestamp from requestAnimationFrame
 */
const animate = (currentTime) => {
	// Begin performance measurement
	performanceMonitor.begin();

	// Calculate delta time (time since last frame)
	// Convert from milliseconds to seconds
	// Cap to prevent huge jumps when tab inactive
	const deltaTime = Math.min(
		(currentTime - lastTime) / 1000,
		ANIMATION_CONFIG.DELTA_TIME_CAP
	);
	lastTime = currentTime;

	// Update current particle effect
	switch (GUIControls.currentEffect) {
		case "galaxy":
			Galaxy.update(deltaTime);
			break;
		case "fireworks":
			Fireworks.update(deltaTime);
			break;
		case "morphing":
			Morphing.update(deltaTime);
			break;
	}

	// Render scene
	sceneSetup.render();

	// End performance measurement
	performanceMonitor.end();

	// Request next frame
	window.requestAnimationFrame(animate);
};

// Start animation loop
animate(0);

// Log successful initialization
console.log("Particle Effects Showcase initialized");
console.log("Current effect:", GUIControls.currentEffect);
console.log("Performance monitoring: active");
