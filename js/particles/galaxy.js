/**
 * GALAXY PARTICLE SYSTEM
 * Creates spiral galaxy with multiple arms
 * Uses mathematical patterns (polar coordinates, sine/cosine) for spiral shape
 */
const Galaxy = {
	// Three.js components for particle system
	geometry: null, // Holds vertex positions and colors
	material: null, // Defines how particles are rendered
	points: null, // The actual particle system object

	// Configuration (copy of constants so GUI can modify)
	params: { ...GALAXY_CONFIG },

	/**
	 * Initialize galaxy
	 * @returns {Galaxy} Returns self for method chaining
	 */
	init() {
		this.generate();
		return this;
	},

	/**
	 * Generate galaxy particles
	 * Creates spiral pattern using polar coordinates
	 */
	generate() {
		// Clean up old galaxy if it exists
		this.dispose();

		// BufferGeometry = optimized geometry for large particle counts
		this.geometry = new THREE.BufferGeometry();

		// Float32Array = typed array for GPU efficiency
		// Each particle needs 3 values: x, y, z
		const positions = new Float32Array(this.params.PARTICLE_COUNT * 3);
		// Each particle needs 3 color values: r, g, b
		const colors = new Float32Array(this.params.PARTICLE_COUNT * 3);

		// Convert hex colors to Three.js Color objects for interpolation
		const colorInside = new THREE.Color(this.params.INSIDE_COLOR);
		const colorOutside = new THREE.Color(this.params.OUTSIDE_COLOR);

		// Generate each particle
		for (let i = 0; i < this.params.PARTICLE_COUNT; i++) {
			const i3 = i * 3; // Array index (each particle uses 3 slots)

			// CALCULATE POSITION
			// Random radius (distance from center)
			const radius = Math.random() * this.params.RADIUS;

			// Spin angle creates the twist in spiral
			// Farther from center = more twist
			const spinAngle = radius * this.params.SPIN;

			// Branch angle determines which spiral arm
			// Divides circle into equal sections for each arm
			const branchAngle =
				((i % this.params.BRANCHES) / this.params.BRANCHES) *
				MATH_CONSTANTS.TWO_PI;

			// Randomness adds scatter around perfect spiral
			// Math.pow creates clustering (most particles close to arms)
			// Random < 0.5 gives 50% chance of positive/negative offset
			const randomX =
				Math.pow(Math.random(), this.params.RANDOMNESS_POWER) *
				(Math.random() < 0.5 ? 1 : -1) *
				this.params.RANDOMNESS;
			const randomY =
				Math.pow(Math.random(), this.params.RANDOMNESS_POWER) *
				(Math.random() < 0.5 ? 1 : -1) *
				this.params.RANDOMNESS;
			const randomZ =
				Math.pow(Math.random(), this.params.RANDOMNESS_POWER) *
				(Math.random() < 0.5 ? 1 : -1) *
				this.params.RANDOMNESS;

			// Convert polar coordinates (radius, angle) to cartesian (x, y, z)
			// cos/sin give circular motion around Y axis
			positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX; // X
			positions[i3 + 1] = randomY; // Y (flat galaxy, only random offset)
			positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ; // Z

			// CALCULATE COLOR
			// Interpolate between inside and outside colors based on radius
			// lerp = linear interpolation (gradual color transition)
			const mixedColor = colorInside.clone();
			mixedColor.lerp(colorOutside, radius / this.params.RADIUS);

			// Store RGB values
			colors[i3] = mixedColor.r;
			colors[i3 + 1] = mixedColor.g;
			colors[i3 + 2] = mixedColor.b;
		}

		// Add position data to geometry
		// BufferAttribute links typed array to geometry
		// Second parameter (3) means 3 values per vertex (x, y, z)
		this.geometry.setAttribute(
			"position",
			new THREE.BufferAttribute(positions, 3)
		);
		this.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

		// Create material for particles
		this.material = new THREE.PointsMaterial({
			size: this.params.PARTICLE_SIZE,
			sizeAttenuation: true, // Smaller when far away (realistic depth)
			depthWrite: false, // Don't write to depth buffer (prevents particles blocking each other)
			blending: THREE.AdditiveBlending, // Overlapping particles add brightness (glow effect)
			vertexColors: true, // Use colors from geometry instead of uniform color
		});

		// Create Points object (particle system)
		this.points = new THREE.Points(this.geometry, this.material);

		// Add to scene
		SceneSetup.scene.add(this.points);
	},

	/**
	 * Update galaxy animation
	 * Called every frame
	 * @param {number} deltaTime - Time since last frame (unused here but kept for consistency)
	 */
	update(deltaTime) {
		if (this.points) {
			// Rotate galaxy around Y axis (vertical spin)
			this.points.rotation.y += this.params.ROTATION_SPEED;
		}
	},

	/**
	 * Clean up resources
	 * Important to prevent memory leaks when switching effects
	 */
	dispose() {
		if (this.points !== null) {
			// Dispose geometry (frees GPU memory)
			this.geometry.dispose();
			// Dispose material (frees GPU memory)
			this.material.dispose();
			// Remove from scene
			SceneSetup.scene.remove(this.points);
		}
	},
};
