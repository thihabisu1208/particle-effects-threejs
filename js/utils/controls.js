/**
 * GUI CONTROLS
 * Creates dat.GUI interface for tweaking parameters
 * Handles effect switching via buttons
 */
const GUIControls = {
	gui: null,
	currentEffect: "galaxy",
	folders: {}, // Store folder references for cleanup

	/**
	 * Initialize GUI
	 * @returns {GUIControls} Returns self for method chaining
	 */
	init() {
		this.gui = new dat.GUI();
		this.setupGalaxyControls();
		this.setupFireworksControls();
		this.setupMorphingControls();
		this.setupEffectSwitcher();

		// Show only galaxy controls initially
		this.showControlsForEffect("galaxy");

		return this;
	},

	/**
	 * Setup dat.GUI controls for galaxy parameters
	 */
	setupGalaxyControls() {
		const galaxyFolder = this.gui.addFolder("Galaxy");
		this.folders.galaxy = galaxyFolder;

		// Particle count slider
		galaxyFolder
			.add(Galaxy.params, "PARTICLE_COUNT")
			.min(100)
			.max(100000)
			.step(100)
			.name("Particle Count")
			.onFinishChange(() => Galaxy.generate());

		// Radius slider
		galaxyFolder
			.add(Galaxy.params, "RADIUS")
			.min(0.01)
			.max(20)
			.step(0.01)
			.name("Radius")
			.onFinishChange(() => Galaxy.generate());

		// Number of spiral arms
		galaxyFolder
			.add(Galaxy.params, "BRANCHES")
			.min(2)
			.max(20)
			.step(1)
			.name("Branches")
			.onFinishChange(() => Galaxy.generate());

		// Spiral twist amount
		galaxyFolder
			.add(Galaxy.params, "SPIN")
			.min(-5)
			.max(5)
			.step(0.001)
			.name("Spin")
			.onFinishChange(() => Galaxy.generate());

		// Particle scatter amount
		galaxyFolder
			.add(Galaxy.params, "RANDOMNESS")
			.min(0)
			.max(2)
			.step(0.001)
			.name("Randomness")
			.onFinishChange(() => Galaxy.generate());

		// Particle clustering strength
		galaxyFolder
			.add(Galaxy.params, "RANDOMNESS_POWER")
			.min(1)
			.max(10)
			.step(0.001)
			.name("Randomness Power")
			.onFinishChange(() => Galaxy.generate());

		// Center color picker
		galaxyFolder
			.addColor(Galaxy.params, "INSIDE_COLOR")
			.name("Inside Color")
			.onFinishChange(() => Galaxy.generate());

		// Edge color picker
		galaxyFolder
			.addColor(Galaxy.params, "OUTSIDE_COLOR")
			.name("Outside Color")
			.onFinishChange(() => Galaxy.generate());

		// Open folder by default
		galaxyFolder.open();
	},

	/**
	 * Setup dat.GUI controls for fireworks parameters
	 */
	setupFireworksControls() {
		const fireworksFolder = this.gui.addFolder("Fireworks");
		this.folders.fireworks = fireworksFolder;

		// Particle count per firework
		fireworksFolder
			.add(FIREWORKS_CONFIG, "PARTICLE_COUNT")
			.min(100)
			.max(5000)
			.step(100)
			.name("Particles per Burst");

		// Launch speed
		fireworksFolder
			.add(FIREWORKS_CONFIG, "LAUNCH_VELOCITY")
			.min(5)
			.max(30)
			.step(1)
			.name("Launch Speed");

		// Explosion radius
		fireworksFolder
			.add(FIREWORKS_CONFIG, "EXPLOSION_RADIUS")
			.min(1)
			.max(10)
			.step(0.1)
			.name("Explosion Radius");

		// Gravity strength
		fireworksFolder
			.add(FIREWORKS_CONFIG, "GRAVITY")
			.min(-20)
			.max(0)
			.step(0.1)
			.name("Gravity");

		// Air friction
		fireworksFolder
			.add(FIREWORKS_CONFIG, "FRICTION")
			.min(0.9)
			.max(1.0)
			.step(0.001)
			.name("Friction");

		// Particle size
		fireworksFolder
			.add(FIREWORKS_CONFIG, "PARTICLE_SIZE")
			.min(0.01)
			.max(0.2)
			.step(0.01)
			.name("Particle Size");

		// Fade speed
		fireworksFolder
			.add(FIREWORKS_CONFIG, "FADE_SPEED")
			.min(0.001)
			.max(0.1)
			.step(0.001)
			.name("Fade Speed");

		// Launch interval
		fireworksFolder
			.add(FIREWORKS_CONFIG, "LAUNCH_INTERVAL")
			.min(500)
			.max(5000)
			.step(100)
			.name("Launch Interval (ms)");

		// Manual launch button
		fireworksFolder
			.add({ launch: () => Fireworks.launch() }, "launch")
			.name("Launch Firework");
	},

	/**
	 * Setup dat.GUI controls for morphing parameters
	 */
	setupMorphingControls() {
		const morphingFolder = this.gui.addFolder("Morphing");
		this.folders.morphing = morphingFolder;

		// Particle count
		morphingFolder
			.add(MORPHING_CONFIG, "PARTICLE_COUNT")
			.min(100)
			.max(20000)
			.step(100)
			.name("Particle Count")
			.onFinishChange(() => Morphing.generate());

		// Morph duration
		morphingFolder
			.add(MORPHING_CONFIG, "MORPH_DURATION")
			.min(1000)
			.max(10000)
			.step(100)
			.name("Morph Duration (ms)");

		// Transition smoothness
		morphingFolder
			.add(MORPHING_CONFIG, "TRANSITION_EASE")
			.min(0.01)
			.max(0.2)
			.step(0.01)
			.name("Transition Speed");

		// Particle size
		morphingFolder
			.add(MORPHING_CONFIG, "PARTICLE_SIZE")
			.min(0.005)
			.max(0.1)
			.step(0.005)
			.name("Particle Size");

		// Noise strength
		morphingFolder
			.add(MORPHING_CONFIG, "NOISE_STRENGTH")
			.min(0)
			.max(1)
			.step(0.01)
			.name("Noise Strength");

		// Noise speed
		morphingFolder
			.add(MORPHING_CONFIG, "NOISE_SPEED")
			.min(0)
			.max(0.01)
			.step(0.0001)
			.name("Noise Speed");

		// Manual morph button
		morphingFolder
			.add({ morph: () => Morphing.morphToNext() }, "morph")
			.name("Morph to Next Shape");
	},

	/**
	 * Show controls for specific effect, hide others
	 * @param {string} effect - Effect name
	 */
	showControlsForEffect(effect) {
		// Hide all folders first
		if (this.folders.galaxy) this.folders.galaxy.close();
		if (this.folders.fireworks) this.folders.fireworks.close();
		if (this.folders.morphing) this.folders.morphing.close();

		// Show and open the relevant folder
		switch (effect) {
			case "galaxy":
				if (this.folders.galaxy) this.folders.galaxy.open();
				break;
			case "fireworks":
				if (this.folders.fireworks) this.folders.fireworks.open();
				break;
			case "morphing":
				if (this.folders.morphing) this.folders.morphing.open();
				break;
		}
	},

	/**
	 * Setup effect switcher button event listeners
	 */
	setupEffectSwitcher() {
		const buttons = document.querySelectorAll("#effect-selector button");

		buttons.forEach((button) => {
			button.addEventListener("click", () => {
				const effect = button.dataset.effect;
				this.switchEffect(effect);

				// Update button active states
				buttons.forEach((btn) => btn.classList.remove("active"));
				button.classList.add("active");
			});
		});
	},

	/**
	 * Switch between different particle effects
	 * Disposes old effect and initializes new one
	 * @param {string} effect - Effect name: 'galaxy', 'fireworks', or 'morphing'
	 */
	switchEffect(effect) {
		// Don't switch if already on this effect
		if (effect === this.currentEffect) return;

		// Dispose current effect
		switch (this.currentEffect) {
			case "galaxy":
				Galaxy.dispose();
				break;
			case "fireworks":
				Fireworks.dispose();
				break;
			case "morphing":
				Morphing.dispose();
				break;
		}

		// Initialize new effect
		switch (effect) {
			case "galaxy":
				Galaxy.init();
				break;
			case "fireworks":
				Fireworks.init();
				break;
			case "morphing":
				Morphing.init();
				break;
		}

		this.currentEffect = effect;

		// Move camera to appropriate position for this effect
		SceneSetup.setCameraForEffect(effect);

		// Show appropriate controls
		this.showControlsForEffect(effect);

		console.log(`Switched to ${effect} effect`);
	},
};
