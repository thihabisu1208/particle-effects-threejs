/**
 * TEXTURE GENERATOR
 * Creates particle textures procedurally without external image files
 * All textures are generated in canvas and converted to Three.js textures
 */
const TextureGenerator = {
	/**
	 * Generate circular particle texture with radial gradient
	 * Used for soft, glowing particle appearance
	 * @param {number} size - Texture size in pixels (power of 2 recommended for GPU)
	 * @returns {THREE.CanvasTexture} Generated texture ready for Three.js
	 */
	createCircleTexture(size = TEXTURE_CONFIG.CIRCLE_SIZE) {
		// Create HTML5 canvas element
		const canvas = document.createElement("canvas");
		canvas.width = size;
		canvas.height = size;

		const ctx = canvas.getContext("2d");
		const center = size / 2;

		// Create radial gradient: bright center fading to transparent edges
		const gradient = ctx.createRadialGradient(
			center,
			center,
			0, // Start circle (center point, radius 0)
			center,
			center,
			center // End circle (center point, radius = half size)
		);

		// Define gradient color stops
		gradient.addColorStop(0, "rgba(255, 255, 255, 1)"); // Bright white center
		gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.8)"); // Slight fade
		gradient.addColorStop(1, "rgba(255, 255, 255, 0)"); // Transparent edge

		// Fill canvas with gradient
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, size, size);

		// Convert canvas to Three.js texture
		const texture = new THREE.CanvasTexture(canvas);
		texture.needsUpdate = true;

		return texture;
	},

	/**
	 * Generate star-shaped particle texture
	 * Creates multi-pointed star for visual variation
	 * @param {number} size - Texture size in pixels
	 * @param {number} points - Number of star points
	 * @returns {THREE.CanvasTexture} Generated star texture
	 */
	createStarTexture(
		size = TEXTURE_CONFIG.STAR_SIZE,
		points = TEXTURE_CONFIG.STAR_POINTS
	) {
		const canvas = document.createElement("canvas");
		canvas.width = size;
		canvas.height = size;

		const ctx = canvas.getContext("2d");
		const centerX = size / 2;
		const centerY = size / 2;
		const outerRadius = size / 2; // Tip of star points
		const innerRadius = size / 4; // Inner corners of star

		ctx.fillStyle = "white";
		ctx.beginPath();

		// Draw star by alternating between outer and inner radii
		for (let i = 0; i < points * 2; i++) {
			// Alternate between outer points and inner valleys
			const radius = i % 2 === 0 ? outerRadius : innerRadius;
			const angle = (i * Math.PI) / points;
			const x = centerX + Math.cos(angle) * radius;
			const y = centerY + Math.sin(angle) * radius;

			if (i === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
		}

		ctx.closePath();
		ctx.fill();

		// Add glow effect around star
		ctx.shadowBlur = 10;
		ctx.shadowColor = "white";
		ctx.fill();

		const texture = new THREE.CanvasTexture(canvas);
		texture.needsUpdate = true;

		return texture;
	},

	/**
	 * Generate elongated spark texture for motion trails
	 * Used for firework trails and streaking effects
	 * @param {number} width - Texture width
	 * @param {number} height - Texture height
	 * @returns {THREE.CanvasTexture} Generated spark texture
	 */
	createSparkTexture(
		width = TEXTURE_CONFIG.SPARK_WIDTH,
		height = TEXTURE_CONFIG.SPARK_HEIGHT
	) {
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;

		const ctx = canvas.getContext("2d");

		// Linear gradient: bright left fading to transparent right
		// Creates motion trail effect
		const gradient = ctx.createLinearGradient(0, 0, width, 0);
		gradient.addColorStop(0, "rgba(255, 255, 255, 1)"); // Bright head
		gradient.addColorStop(0.3, "rgba(255, 255, 255, 0.6)"); // Middle fade
		gradient.addColorStop(1, "rgba(255, 255, 255, 0)"); // Transparent tail

		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, width, height);

		const texture = new THREE.CanvasTexture(canvas);
		texture.needsUpdate = true;

		return texture;
	},
};
