/**
 * CONSTANTS.JS
 * All configuration values in one place
 * No magic numbers anywhere in the codebase
 */

// ============================================
// SCENE CONFIGURATION
// ============================================
const SCENE_CONFIG = {
	BACKGROUND_COLOR: 0x000000, // Black background
	FOG_NEAR: 1,
	FOG_FAR: 100,
};

// ============================================
// CAMERA CONFIGURATION
// ============================================
const CAMERA_CONFIG = {
	FOV: 75, // Field of view in degrees (human-like perspective)
	NEAR_PLANE: 0.1, // Don't render anything closer than 0.1 units
	FAR_PLANE: 100, // Don't render anything farther than 100 units
	INITIAL_POSITION: { x: 3, y: 3, z: 3 }, // Starting camera position
};

// ============================================
// RENDERER CONFIGURATION
// ============================================
const RENDERER_CONFIG = {
	ANTIALIAS: true, // Smooth edges
	MAX_PIXEL_RATIO: 2, // Cap at 2 for retina displays (higher = slower)
};

// ============================================
// ORBIT CONTROLS CONFIGURATION
// ============================================
const CONTROLS_CONFIG = {
	ENABLE_DAMPING: true, // Smooth momentum when dragging
	DAMPING_FACTOR: 0.05, // How much momentum (lower = more slidey)
	AUTO_ROTATE: false, // Don't auto-rotate by default
	AUTO_ROTATE_SPEED: 0.5, // Speed if auto-rotate enabled
};

// ============================================
// GALAXY PARTICLE SYSTEM CONFIGURATION
// ============================================
const GALAXY_CONFIG = {
	PARTICLE_COUNT: 10000, // Number of stars in galaxy
	RADIUS: 5, // How far galaxy extends from center
	BRANCHES: 3, // Number of spiral arms
	SPIN: 1, // How twisted the spiral is (higher = more twisted)
	RANDOMNESS: 0.2, // Scatter particles around perfect spiral
	RANDOMNESS_POWER: 3, // Clustering strength (higher = tighter to arms)
	INSIDE_COLOR: "#ff6030", // Center color (orange-red)
	OUTSIDE_COLOR: "#1b3984", // Edge color (blue)
	PARTICLE_SIZE: 0.01, // Size of each particle
	ROTATION_SPEED: 0.001, // How fast galaxy spins per frame
};

// ============================================
// FIREWORKS CONFIGURATION
// ============================================
const FIREWORKS_CONFIG = {
	PARTICLE_COUNT: 2000, // Particles per firework explosion (MORE = more impressive)
	LAUNCH_VELOCITY: 18, // How fast rocket travels upward
	EXPLOSION_RADIUS: 5, // How far particles spread on explosion (BIGGER = more dramatic)
	GRAVITY: -5, // Gravity acceleration (less harsh than real gravity for better visuals)
	FRICTION: 0.96, // Air resistance (lower = particles slow down faster)
	PARTICLE_SIZE: 0.08, // Size of firework particles (BIGGER = more visible)
	FADE_SPEED: 0.015, // How fast particles fade out (SLOWER = longer trails)
	LAUNCH_INTERVAL: 1500, // Milliseconds between firework launches (FASTER = more action)
	COLORS: [
		"#ff0040", // Hot pink
		"#ff6600", // Orange
		"#ffff00", // Yellow
		"#00ff00", // Green
		"#00ffff", // Cyan
		"#0080ff", // Blue
		"#ff00ff", // Magenta
		"#ffffff", // White
		"#ffd700", // Gold
		"#ff1493", // Deep pink
	],
};

// ============================================
// MORPHING PARTICLES CONFIGURATION
// ============================================
const MORPHING_CONFIG = {
	PARTICLE_COUNT: 5000, // Number of morphing particles
	MORPH_DURATION: 4000, // Milliseconds to complete shape transition (longer for more shapes)
	TRANSITION_EASE: 0.05, // Smoothness of morph (lower = smoother)
	PARTICLE_SIZE: 0.02, // Size of each particle
	NOISE_STRENGTH: 0.3, // How much simplex noise affects position
	NOISE_SPEED: 0.001, // Speed of noise animation

	// Shape dimensions
	SHAPES: {
		SPHERE_RADIUS: 3,
		CUBE_SIZE: 3,
		TORUS_RADIUS: 2,
		TORUS_TUBE: 0.8,
		HELIX_RADIUS: 2,
		HELIX_HEIGHT: 4,
		HELIX_COILS: 5,
		CONE_RADIUS: 3,
		CONE_HEIGHT: 4,
		CYLINDER_RADIUS: 2,
		CYLINDER_HEIGHT: 4,
		PYRAMID_SIZE: 3,
	},

	// Colors for each shape
	COLORS: {
		SPHERE: "#ff6b6b", // Red
		CUBE: "#4ecdc4", // Cyan
		TORUS: "#ffe66d", // Yellow
		HELIX: "#95e1d3", // Mint
		CONE: "#f38181", // Pink
		CYLINDER: "#aa96da", // Purple
		PYRAMID: "#fcbad3", // Light pink
	},
};

// ============================================
// ANIMATION CONFIGURATION
// ============================================
const ANIMATION_CONFIG = {
	TARGET_FPS: 60, // Ideal frames per second
	DELTA_TIME_CAP: 0.1, // Max delta time to prevent huge jumps when tab inactive
};

// ============================================
// PERFORMANCE THRESHOLDS
// ============================================
const PERFORMANCE_CONFIG = {
	HIGH_FPS_THRESHOLD: 55, // FPS above this = high quality
	MEDIUM_FPS_THRESHOLD: 40, // FPS between 40-55 = medium quality
	LOW_FPS_THRESHOLD: 30, // FPS below 30 = low quality
	MONITOR_INTERVAL: 2000, // Check performance every 2 seconds
};

// ============================================
// QUALITY PRESETS
// ============================================
const QUALITY_PRESETS = {
	HIGH: {
		GALAXY_PARTICLES: 10000,
		FIREWORKS_PARTICLES: 2000,
		MORPHING_PARTICLES: 5000,
		GALAXY_SIZE: 0.01,
		FIREWORKS_SIZE: 0.08,
		MORPHING_SIZE: 0.02,
	},
	MEDIUM: {
		GALAXY_PARTICLES: 6000,
		FIREWORKS_PARTICLES: 1200,
		MORPHING_PARTICLES: 3000,
		GALAXY_SIZE: 0.01,
		FIREWORKS_SIZE: 0.07,
		MORPHING_SIZE: 0.018,
	},
	LOW: {
		GALAXY_PARTICLES: 3000,
		FIREWORKS_PARTICLES: 600,
		MORPHING_PARTICLES: 1500,
		GALAXY_SIZE: 0.008,
		FIREWORKS_SIZE: 0.05,
		MORPHING_SIZE: 0.015,
	},
};

// ============================================
// MATH CONSTANTS
// ============================================
const MATH_CONSTANTS = {
	TWO_PI: Math.PI * 2, // Full circle in radians
	HALF_PI: Math.PI / 2, // Quarter circle
	DEG_TO_RAD: Math.PI / 180, // Degree to radian conversion
	RAD_TO_DEG: 180 / Math.PI, // Radian to degree conversion
};

// ============================================
// TEXTURE GENERATION CONSTANTS
// ============================================
const TEXTURE_CONFIG = {
	CIRCLE_SIZE: 64, // Pixels for circular particle texture
	STAR_SIZE: 64, // Pixels for star-shaped texture
	STAR_POINTS: 5, // Number of star points
	SPARK_WIDTH: 64, // Width of spark trail texture
	SPARK_HEIGHT: 16, // Height of spark trail texture
};
