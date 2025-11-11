// Galaxy fragment shader
// Runs for each pixel of each particle
// Creates circular particle shape with soft edges

varying vec3 vColor;

void main() {
    // Calculate distance from center of particle
    // gl_PointCoord gives UV coordinates (0 to 1) within particle
    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
    
    // Create circular gradient
    // Bright in center, fades to edges
    float strength = 0.05 / distanceToCenter - 0.1;
    
    // Output final color with calculated alpha
    gl_FragColor = vec4(vColor, strength);
}