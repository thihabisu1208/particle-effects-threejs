/**
 * FIREWORKS PARTICLE SYSTEM
 * Creates launching fireworks that explode with physics simulation
 * Includes gravity, friction, and fade-out effects
 */
const Fireworks = {
	// Array of active fireworks
	fireworksArray: [],

	// Timing for launching new fireworks
	lastLaunchTime: 0,

	/**
	 * Initialize fireworks system
	 * @returns {Fireworks} Returns self for method chaining
	 */
	init() {
		this.lastLaunchTime = Date.now();
		// Launch first firework immediately so user sees something
		this.launch();
		return this;
	},

	/**
	 * Launch a new firework
	 * Creates rocket that travels upward before exploding
	 */
	launch() {
		// Firework object holds all data for one firework
		const firework = {
			particles: [], // Array of particle data
			phase: "launching", // Current state: 'launching', 'exploding'
			geometry: new THREE.BufferGeometry(),
			material: null,
			points: null,

			// Random color from palette
			color:
				FIREWORKS_CONFIG.COLORS[
					Math.floor(Math.random() * FIREWORKS_CONFIG.COLORS.length)
				],

			// Random launch position (spread across width)
			launchPosition: {
				x: (Math.random() - 0.5) * 20, // Wider spread: -10 to +10
				y: -8, // Start lower
				z: (Math.random() - 0.5) * 20,
			},

			// Random target height
			targetHeight: 8 + Math.random() * 8, // Higher explosions: 8 to 16 units
		};

		// Initialize all particles at launch position
		for (let i = 0; i < FIREWORKS_CONFIG.PARTICLE_COUNT; i++) {
			firework.particles.push({
				// All particles start together
				position: { ...firework.launchPosition },
				// All move upward initially
				velocity: {
					x: 0,
					y: FIREWORKS_CONFIG.LAUNCH_VELOCITY,
					z: 0,
				},
				life: 1.0, // Opacity (1.0 = fully visible)
			});
		}

		// Create Three.js mesh for firework
		this.createMesh(firework);

		// Add to active fireworks array
		this.fireworksArray.push(firework);
	},

	/**
	 * Create Three.js geometry and material for firework
	 * @param {Object} firework - Firework data object
	 */
	createMesh(firework) {
		const positions = new Float32Array(FIREWORKS_CONFIG.PARTICLE_COUNT * 3);
		const colors = new Float32Array(FIREWORKS_CONFIG.PARTICLE_COUNT * 3);

		const color = new THREE.Color(firework.color);

		// Set initial positions and colors
		for (let i = 0; i < FIREWORKS_CONFIG.PARTICLE_COUNT; i++) {
			const i3 = i * 3;
			const particle = firework.particles[i];

			// Position
			positions[i3] = particle.position.x;
			positions[i3 + 1] = particle.position.y;
			positions[i3 + 2] = particle.position.z;

			// Color (uniform for all particles in this firework)
			colors[i3] = color.r;
			colors[i3 + 1] = color.g;
			colors[i3 + 2] = color.b;
		}

		// Create buffer attributes
		firework.geometry.setAttribute(
			"position",
			new THREE.BufferAttribute(positions, 3)
		);
		firework.geometry.setAttribute(
			"color",
			new THREE.BufferAttribute(colors, 3)
		);

		// Create material with enhanced glow
		firework.material = new THREE.PointsMaterial({
			size: FIREWORKS_CONFIG.PARTICLE_SIZE,
			sizeAttenuation: true,
			depthWrite: false,
			blending: THREE.AdditiveBlending, // Makes overlapping particles glow brighter
			vertexColors: true,
			transparent: true,
			opacity: 1.0,
		});

		// Create Points object and add to scene
		firework.points = new THREE.Points(firework.geometry, firework.material);
		SceneSetup.scene.add(firework.points);
	},

	/**
	 * Explode firework into spherical burst
	 * Assigns random outward velocity to each particle
	 * @param {Object} firework - Firework to explode
	 */
	explode(firework) {
		// Safety check
		if (!firework || !firework.particles || firework.particles.length === 0) {
			return;
		}

		const explosionCenter = { ...firework.particles[0].position };

		// Give each particle random direction and speed
		for (let i = 0; i < firework.particles.length; i++) {
			const particle = firework.particles[i];

			// Safety check for particle
			if (!particle) continue;

			// Random angles for spherical distribution
			// theta = angle around Y axis (0 to 360°)
			// phi = angle from Y axis (0 to 180°)
			const theta = Math.random() * MATH_CONSTANTS.TWO_PI;
			const phi = Math.random() * Math.PI;

			// Variable speed for more natural explosion
			// Some particles fly fast, some slow
			const speed =
				(0.5 + Math.random() * 0.5) * FIREWORKS_CONFIG.EXPLOSION_RADIUS;

			// Convert spherical coordinates to cartesian velocity
			particle.velocity = {
				x: Math.sin(phi) * Math.cos(theta) * speed,
				y: Math.sin(phi) * Math.sin(theta) * speed,
				z: Math.cos(phi) * speed,
			};

			// Reset position to explosion center
			particle.position = { ...explosionCenter };
		}

		// Change phase to exploding
		firework.phase = "exploding";
	},

	/**
	 * Update all active fireworks
	 * Handles physics simulation: gravity, friction, fade-out
	 * @param {number} deltaTime - Time since last frame in seconds
	 */
	update(deltaTime) {
		const currentTime = Date.now();

		// Launch new fireworks at regular intervals
		if (currentTime - this.lastLaunchTime > FIREWORKS_CONFIG.LAUNCH_INTERVAL) {
			this.launch();
			this.lastLaunchTime = currentTime;
		}

		// Update each active firework
		// Iterate backwards so we can safely remove dead fireworks
		for (let i = this.fireworksArray.length - 1; i >= 0; i--) {
			const firework = this.fireworksArray[i];

			// Safety check - skip if firework was already removed or invalid
			if (
				!firework ||
				!firework.particles ||
				!firework.geometry ||
				!firework.geometry.attributes ||
				!firework.geometry.attributes.position
			) {
				this.fireworksArray.splice(i, 1);
				continue;
			}

			const positions = firework.geometry.attributes.position.array;

			if (firework.phase === "launching") {
				// LAUNCHING PHASE - rocket traveling upward
				const firstParticle = firework.particles[0];

				// Safety check
				if (!firstParticle) {
					this.fireworksArray.splice(i, 1);
					continue;
				}

				// Update all particles (they move together during launch)
				for (let j = 0; j < firework.particles.length; j++) {
					const particle = firework.particles[j];

					// Safety check for particle
					if (!particle || !particle.velocity || !particle.position) continue;

					// Apply gravity (negative Y acceleration)
					particle.velocity.y += FIREWORKS_CONFIG.GRAVITY * deltaTime;

					// Update position based on velocity
					particle.position.x += particle.velocity.x * deltaTime;
					particle.position.y += particle.velocity.y * deltaTime;
					particle.position.z += particle.velocity.z * deltaTime;

					// Update geometry array
					const j3 = j * 3;
					positions[j3] = particle.position.x;
					positions[j3 + 1] = particle.position.y;
					positions[j3 + 2] = particle.position.z;
				}

				// Check if reached target height or velocity is negative (falling back down)
				if (
					firstParticle.position.y >= firework.targetHeight ||
					firstParticle.velocity.y <= 0
				) {
					this.explode(firework);
				}
			} else if (firework.phase === "exploding") {
				// EXPLODING PHASE - particles spreading outward

				for (let j = 0; j < firework.particles.length; j++) {
					const particle = firework.particles[j];

					// Safety check for particle
					if (!particle || !particle.velocity || !particle.position) continue;

					// Apply gravity
					particle.velocity.y += FIREWORKS_CONFIG.GRAVITY * deltaTime;

					// Apply air friction (velocity decay)
					particle.velocity.x *= FIREWORKS_CONFIG.FRICTION;
					particle.velocity.y *= FIREWORKS_CONFIG.FRICTION;
					particle.velocity.z *= FIREWORKS_CONFIG.FRICTION;

					// Update position
					particle.position.x += particle.velocity.x * deltaTime;
					particle.position.y += particle.velocity.y * deltaTime;
					particle.position.z += particle.velocity.z * deltaTime;

					// Fade out over time
					particle.life -= FIREWORKS_CONFIG.FADE_SPEED;
					if (particle.life < 0) particle.life = 0;

					// Update geometry
					const j3 = j * 3;
					positions[j3] = particle.position.x;
					positions[j3 + 1] = particle.position.y;
					positions[j3 + 2] = particle.position.z;
				}

				// Update material opacity for entire firework
				if (firework.material && firework.particles[0]) {
					firework.material.opacity = Math.max(0, firework.particles[0].life);
				}

				// Remove dead fireworks (when faded out completely)
				if (firework.particles[0] && firework.particles[0].life <= 0) {
					firework.geometry.dispose();
					firework.material.dispose();
					SceneSetup.scene.remove(firework.points);
					this.fireworksArray.splice(i, 1); // Remove from array
					continue; // Skip the position update below
				}
			}

			// Tell Three.js geometry was updated
			if (firework.geometry && firework.geometry.attributes.position) {
				firework.geometry.attributes.position.needsUpdate = true;
			}
		}
	},

	/**
	 * Clean up all fireworks
	 * Called when switching to different effect
	 */
	dispose() {
		for (const firework of this.fireworksArray) {
			if (firework && firework.geometry) {
				firework.geometry.dispose();
			}
			if (firework && firework.material) {
				firework.material.dispose();
			}
			if (firework && firework.points) {
				SceneSetup.scene.remove(firework.points);
			}
		}
		this.fireworksArray = [];
		this.lastLaunchTime = 0;
	},
};
