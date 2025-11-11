/**
 * SCENE SETUP UTILITY
 * Initializes Three.js core components: scene, camera, renderer, controls
 * Handles window resize events
 */
const SceneSetup = {
	// Three.js core components
	canvas: null,
	scene: null,
	camera: null,
	renderer: null,
	controls: null,

	/**
	 * Initialize all Three.js components
	 * @returns {SceneSetup} Returns self for method chaining
	 */
	init() {
		// Get canvas element from DOM
		this.canvas = document.querySelector("#webgl");

		// Create scene (container for all 3D objects)
		this.scene = new THREE.Scene();
		this.scene.background = new THREE.Color(SCENE_CONFIG.BACKGROUND_COLOR);

		// Initialize components in order
		this.setupCamera();
		this.setupRenderer();
		this.setupControls();
		this.setupResizeHandler();

		return this;
	},

	/**
	 * Setup perspective camera
	 * Perspective camera mimics human vision with depth
	 */
	setupCamera() {
		this.camera = new THREE.PerspectiveCamera(
			CAMERA_CONFIG.FOV, // Field of view (wider = more peripheral vision)
			window.innerWidth / window.innerHeight, // Aspect ratio (width/height)
			CAMERA_CONFIG.NEAR_PLANE, // Near clipping (don't render closer than this)
			CAMERA_CONFIG.FAR_PLANE // Far clipping (don't render farther than this)
		);

		// Position camera in 3D space
		this.camera.position.set(
			CAMERA_CONFIG.INITIAL_POSITION.x,
			CAMERA_CONFIG.INITIAL_POSITION.y,
			CAMERA_CONFIG.INITIAL_POSITION.z
		);

		// Add camera to scene (required for rendering)
		this.scene.add(this.camera);
	},

	/**
	 * Setup WebGL renderer
	 * Converts 3D scene to 2D image on canvas
	 */
	setupRenderer() {
		this.renderer = new THREE.WebGLRenderer({
			canvas: this.canvas,
			antialias: RENDERER_CONFIG.ANTIALIAS, // Smooth edges (slight performance cost)
			alpha: false, // Don't need transparency
		});

		// Set canvas size to fill window
		this.renderer.setSize(window.innerWidth, window.innerHeight);

		// Set pixel ratio for retina displays
		// Cap at 2 to avoid performance issues on high-DPI displays
		this.renderer.setPixelRatio(
			Math.min(window.devicePixelRatio, RENDERER_CONFIG.MAX_PIXEL_RATIO)
		);
	},

	/**
	 * Setup orbit controls for camera
	 * Allows user to rotate, zoom, pan with mouse/touch
	 */
	setupControls() {
		this.controls = new THREE.OrbitControls(this.camera, this.canvas);

		// Damping adds smooth momentum to camera movement
		this.controls.enableDamping = CONTROLS_CONFIG.ENABLE_DAMPING;
		this.controls.dampingFactor = CONTROLS_CONFIG.DAMPING_FACTOR;

		// Auto-rotation (disabled by default)
		this.controls.autoRotate = CONTROLS_CONFIG.AUTO_ROTATE;
		this.controls.autoRotateSpeed = CONTROLS_CONFIG.AUTO_ROTATE_SPEED;
	},

	/**
	 * Handle window resize events
	 * Updates camera and renderer to match new window size
	 */
	setupResizeHandler() {
		window.addEventListener("resize", () => {
			// Update camera aspect ratio
			this.camera.aspect = window.innerWidth / window.innerHeight;

			// Must call this after changing camera properties
			// Recalculates projection matrix for correct rendering
			this.camera.updateProjectionMatrix();

			// Update renderer size
			this.renderer.setSize(window.innerWidth, window.innerHeight);
			this.renderer.setPixelRatio(
				Math.min(window.devicePixelRatio, RENDERER_CONFIG.MAX_PIXEL_RATIO)
			);
		});
	},

	/**
	 * Set camera position for specific effect
	 * @param {string} effect - Effect name: 'galaxy', 'fireworks', 'morphing'
	 */
	setCameraForEffect(effect) {
		let targetPosition;

		switch (effect) {
			case "galaxy":
				// Side view for spiral pattern
				targetPosition = { x: 3, y: 3, z: 3 };
				break;
			case "fireworks":
				// Lower, farther back to see full firework arcs
				targetPosition = { x: 0, y: 5, z: 25 };
				break;
			case "morphing":
				// Medium distance for shape viewing
				targetPosition = { x: 3, y: 3, z: 3 };
				break;
			default:
				targetPosition = { x: 3, y: 3, z: 3 };
		}

		// Smoothly animate camera to new position
		const startPosition = {
			x: this.camera.position.x,
			y: this.camera.position.y,
			z: this.camera.position.z,
		};

		const duration = 1000; // 1 second transition
		const startTime = Date.now();

		const animateCamera = () => {
			const elapsed = Date.now() - startTime;
			const progress = Math.min(elapsed / duration, 1);

			// Ease in-out for smooth transition
			const easeProgress =
				progress < 0.5
					? 2 * progress * progress
					: 1 - Math.pow(-2 * progress + 2, 2) / 2;

			// Interpolate position
			this.camera.position.x =
				startPosition.x + (targetPosition.x - startPosition.x) * easeProgress;
			this.camera.position.y =
				startPosition.y + (targetPosition.y - startPosition.y) * easeProgress;
			this.camera.position.z =
				startPosition.z + (targetPosition.z - startPosition.z) * easeProgress;

			// Reset controls target to origin
			this.controls.target.set(0, 0, 0);
			this.controls.update();

			// Continue animation if not complete
			if (progress < 1) {
				requestAnimationFrame(animateCamera);
			}
		};

		animateCamera();
	},

	/**
	 * Render one frame
	 * Call this in animation loop
	 */
	render() {
		// Update controls (required for damping to work)
		this.controls.update();

		// Render scene from camera's perspective
		this.renderer.render(this.scene, this.camera);
	},
};
