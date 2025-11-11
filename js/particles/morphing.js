/**
 * MORPHING PARTICLE SYSTEM
 * Particles smoothly transition between different 3D shapes
 * Uses simplex noise for organic movement
 * Cycles through: Sphere → Cube → Torus → Helix → Cone → Cylinder → Pyramid → (repeat)
 */
const Morphing = {
	// Three.js components
	geometry: null,
	material: null,
	points: null,

	// Particle data array
	particles: [], // Each particle stores current, target, and original positions

	// Morphing state
	currentShape: "sphere", // Current shape name
	targetShape: "cube", // Shape morphing towards
	morphing: false, // Is currently morphing?

	// Simplex noise generator for organic movement
	simplex: null,

	// Time tracker for noise animation
	time: 0,

	/**
	 * Initialize morphing system
	 * @returns {Morphing} Returns self for method chaining
	 */
	init() {
		// Initialize simplex noise generator
		this.simplex = new SimplexNoise();

		// Generate initial particles
		this.generate();

		// Start automatic shape cycling
		this.startMorphCycle();

		return this;
	},

	/**
	 * Generate particle system
	 * Creates particles in initial sphere shape
	 */
	generate() {
		this.dispose();

		this.geometry = new THREE.BufferGeometry();
		this.particles = [];

		const positions = new Float32Array(MORPHING_CONFIG.PARTICLE_COUNT * 3);
		const colors = new Float32Array(MORPHING_CONFIG.PARTICLE_COUNT * 3);

		// Start with sphere shape
		const spherePositions = this.generateSphere();
		const color = new THREE.Color(MORPHING_CONFIG.COLORS.SPHERE);

		// Initialize each particle
		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const i3 = i * 3;

			// Store three positions for each particle:
			// - current: where particle is now
			// - target: where particle is moving towards
			// - original: starting position (for reference)
			this.particles.push({
				current: { ...spherePositions[i] },
				target: { ...spherePositions[i] },
				original: { ...spherePositions[i] },
			});

			// Set initial position
			positions[i3] = spherePositions[i].x;
			positions[i3 + 1] = spherePositions[i].y;
			positions[i3 + 2] = spherePositions[i].z;

			// Set initial color
			colors[i3] = color.r;
			colors[i3 + 1] = color.g;
			colors[i3 + 2] = color.b;
		}

		// Create buffer attributes
		this.geometry.setAttribute(
			"position",
			new THREE.BufferAttribute(positions, 3)
		);
		this.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

		// Create material
		this.material = new THREE.PointsMaterial({
			size: MORPHING_CONFIG.PARTICLE_SIZE,
			sizeAttenuation: true,
			depthWrite: false,
			blending: THREE.AdditiveBlending,
			vertexColors: true,
		});

		// Create and add to scene
		this.points = new THREE.Points(this.geometry, this.material);
		SceneSetup.scene.add(this.points);
	},

	/**
	 * Generate sphere shape positions
	 * Distributes particles evenly across sphere surface
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateSphere() {
		const positions = [];
		const radius = MORPHING_CONFIG.SHAPES.SPHERE_RADIUS;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const theta = Math.random() * MATH_CONSTANTS.TWO_PI;
			const phi = Math.acos(Math.random() * 2 - 1);

			positions.push({
				x: radius * Math.sin(phi) * Math.cos(theta),
				y: radius * Math.sin(phi) * Math.sin(theta),
				z: radius * Math.cos(phi),
			});
		}

		return positions;
	},

	/**
	 * Generate cube shape positions
	 * Distributes particles across cube faces
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateCube() {
		const positions = [];
		const size = MORPHING_CONFIG.SHAPES.CUBE_SIZE;
		const half = size / 2;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const face = Math.floor(Math.random() * 6);
			let x, y, z;

			switch (face) {
				case 0:
					x = (Math.random() - 0.5) * size;
					y = (Math.random() - 0.5) * size;
					z = half;
					break;
				case 1:
					x = (Math.random() - 0.5) * size;
					y = (Math.random() - 0.5) * size;
					z = -half;
					break;
				case 2:
					x = (Math.random() - 0.5) * size;
					y = half;
					z = (Math.random() - 0.5) * size;
					break;
				case 3:
					x = (Math.random() - 0.5) * size;
					y = -half;
					z = (Math.random() - 0.5) * size;
					break;
				case 4:
					x = half;
					y = (Math.random() - 0.5) * size;
					z = (Math.random() - 0.5) * size;
					break;
				case 5:
					x = -half;
					y = (Math.random() - 0.5) * size;
					z = (Math.random() - 0.5) * size;
					break;
			}

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Generate torus (donut) shape positions
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateTorus() {
		const positions = [];
		const radius = MORPHING_CONFIG.SHAPES.TORUS_RADIUS;
		const tube = MORPHING_CONFIG.SHAPES.TORUS_TUBE;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const u = Math.random() * MATH_CONSTANTS.TWO_PI;
			const v = Math.random() * MATH_CONSTANTS.TWO_PI;

			const x = (radius + tube * Math.cos(v)) * Math.cos(u);
			const y = (radius + tube * Math.cos(v)) * Math.sin(u);
			const z = tube * Math.sin(v);

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Generate helix (DNA spiral) shape positions
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateHelix() {
		const positions = [];
		const radius = MORPHING_CONFIG.SHAPES.HELIX_RADIUS;
		const height = MORPHING_CONFIG.SHAPES.HELIX_HEIGHT;
		const coils = MORPHING_CONFIG.SHAPES.HELIX_COILS;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const t =
				(i / MORPHING_CONFIG.PARTICLE_COUNT) * coils * MATH_CONSTANTS.TWO_PI;
			const y = (i / MORPHING_CONFIG.PARTICLE_COUNT) * height - height / 2;

			const x = radius * Math.cos(t);
			const z = radius * Math.sin(t);

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Generate cone shape positions
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateCone() {
		const positions = [];
		const radius = MORPHING_CONFIG.SHAPES.CONE_RADIUS;
		const height = MORPHING_CONFIG.SHAPES.CONE_HEIGHT;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const y = Math.random() * height - height / 2;
			const currentRadius = radius * (1 - (y + height / 2) / height);
			const theta = Math.random() * MATH_CONSTANTS.TWO_PI;

			const x = currentRadius * Math.cos(theta);
			const z = currentRadius * Math.sin(theta);

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Generate cylinder shape positions
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generateCylinder() {
		const positions = [];
		const radius = MORPHING_CONFIG.SHAPES.CYLINDER_RADIUS;
		const height = MORPHING_CONFIG.SHAPES.CYLINDER_HEIGHT;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const y = Math.random() * height - height / 2;
			const theta = Math.random() * MATH_CONSTANTS.TWO_PI;

			const x = radius * Math.cos(theta);
			const z = radius * Math.sin(theta);

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Generate pyramid shape positions
	 * @returns {Array} Array of position objects {x, y, z}
	 */
	generatePyramid() {
		const positions = [];
		const size = MORPHING_CONFIG.SHAPES.PYRAMID_SIZE;
		const height = size;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			const y = Math.random() * height - height / 2;
			const scale = 1 - (y + height / 2) / height;

			const face = Math.floor(Math.random() * 5); // 4 sides + 1 base

			let x, z;

			if (face === 4) {
				// Base
				x = (Math.random() - 0.5) * size;
				z = (Math.random() - 0.5) * size;
			} else {
				// One of 4 triangular sides
				const t = Math.random();
				const angle =
					(face * Math.PI) / 2 + (Math.random() - 0.5) * (Math.PI / 2);
				const dist = (t * scale * size) / 2;

				x = dist * Math.cos(angle);
				z = dist * Math.sin(angle);
			}

			positions.push({ x, y, z });
		}

		return positions;
	},

	/**
	 * Start automatic morph cycle
	 * Morphs to next shape every few seconds
	 */
	startMorphCycle() {
		setInterval(() => {
			this.morphToNext();
		}, MORPHING_CONFIG.MORPH_DURATION);
	},

	/**
	 * Begin morphing to next shape in sequence
	 * Sphere → Cube → Torus → Helix → Cone → Cylinder → Pyramid → (repeat)
	 */
	morphToNext() {
		const shapes = [
			"sphere",
			"cube",
			"torus",
			"helix",
			"cone",
			"cylinder",
			"pyramid",
		];
		const currentIndex = shapes.indexOf(this.currentShape);
		const nextIndex = (currentIndex + 1) % shapes.length;

		this.targetShape = shapes[nextIndex];
		this.morphing = true;

		// Generate target positions for new shape
		let targetPositions;
		let targetColor;

		switch (this.targetShape) {
			case "sphere":
				targetPositions = this.generateSphere();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.SPHERE);
				break;
			case "cube":
				targetPositions = this.generateCube();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.CUBE);
				break;
			case "torus":
				targetPositions = this.generateTorus();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.TORUS);
				break;
			case "helix":
				targetPositions = this.generateHelix();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.HELIX);
				break;
			case "cone":
				targetPositions = this.generateCone();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.CONE);
				break;
			case "cylinder":
				targetPositions = this.generateCylinder();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.CYLINDER);
				break;
			case "pyramid":
				targetPositions = this.generatePyramid();
				targetColor = new THREE.Color(MORPHING_CONFIG.COLORS.PYRAMID);
				break;
		}

		// Update particle targets and colors
		const colors = this.geometry.attributes.color.array;

		for (let i = 0; i < MORPHING_CONFIG.PARTICLE_COUNT; i++) {
			// Set new target position for particle
			this.particles[i].target = { ...targetPositions[i] };

			// Update particle color
			const i3 = i * 3;
			colors[i3] = targetColor.r;
			colors[i3 + 1] = targetColor.g;
			colors[i3 + 2] = targetColor.b;
		}

		// Tell Three.js colors changed
		this.geometry.attributes.color.needsUpdate = true;
	},

	/**
	 * Update particles every frame
	 * Handles morphing animation and simplex noise movement
	 * @param {number} deltaTime - Time since last frame
	 */
	update(deltaTime) {
		// Safety check - make sure particles exist
		if (!this.particles || this.particles.length === 0 || !this.geometry) {
			return;
		}

		this.time += deltaTime;

		const positions = this.geometry.attributes.position.array;

		for (let i = 0; i < this.particles.length; i++) {
			const particle = this.particles[i];

			// Safety check for particle
			if (!particle || !particle.current || !particle.target) {
				continue;
			}

			const i3 = i * 3;

			// MORPHING: Move towards target position
			if (this.morphing) {
				// Lerp (linear interpolation) towards target
				particle.current.x +=
					(particle.target.x - particle.current.x) *
					MORPHING_CONFIG.TRANSITION_EASE;
				particle.current.y +=
					(particle.target.y - particle.current.y) *
					MORPHING_CONFIG.TRANSITION_EASE;
				particle.current.z +=
					(particle.target.z - particle.current.z) *
					MORPHING_CONFIG.TRANSITION_EASE;

				// Check if morph complete (first particle as representative)
				if (i === 0) {
					const distance = Math.sqrt(
						Math.pow(particle.target.x - particle.current.x, 2) +
							Math.pow(particle.target.y - particle.current.y, 2) +
							Math.pow(particle.target.z - particle.current.z, 2)
					);

					// If close enough to target, stop morphing
					if (distance < 0.01) {
						this.morphing = false;
						this.currentShape = this.targetShape;
					}
				}
			}

			// SIMPLEX NOISE: Add organic movement
			const noiseX =
				this.simplex.noise3D(
					particle.current.x * 0.5,
					particle.current.y * 0.5,
					this.time * MORPHING_CONFIG.NOISE_SPEED
				) * MORPHING_CONFIG.NOISE_STRENGTH;

			const noiseY =
				this.simplex.noise3D(
					particle.current.x * 0.5,
					particle.current.y * 0.5 + 100,
					this.time * MORPHING_CONFIG.NOISE_SPEED
				) * MORPHING_CONFIG.NOISE_STRENGTH;

			const noiseZ =
				this.simplex.noise3D(
					particle.current.x * 0.5,
					particle.current.y * 0.5 + 200,
					this.time * MORPHING_CONFIG.NOISE_SPEED
				) * MORPHING_CONFIG.NOISE_STRENGTH;

			// Apply current position + noise offset
			positions[i3] = particle.current.x + noiseX;
			positions[i3 + 1] = particle.current.y + noiseY;
			positions[i3 + 2] = particle.current.z + noiseZ;
		}

		// Tell Three.js positions changed
		this.geometry.attributes.position.needsUpdate = true;

		// Slow rotation for better viewing angle
		if (this.points) {
			this.points.rotation.y += 0.002;
			this.points.rotation.x += 0.001;
		}
	},

	/**
	 * Clean up resources
	 */
	dispose() {
		if (this.points !== null) {
			this.geometry.dispose();
			this.material.dispose();
			SceneSetup.scene.remove(this.points);
		}
		this.particles = [];
	},
};
