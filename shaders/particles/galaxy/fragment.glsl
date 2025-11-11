// Generic particle fragment shader
// Creates circular particles with soft edges

varying vec3 vColor;
varying float vAlpha;

void main() {
    // Calculate distance from center
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    
    // Create circular gradient
    float strength = 1.0 - distanceToCenter * 2.0;
    strength = clamp(strength, 0.0, 1.0);
    
    // Output color with soft edges
    gl_FragColor = vec4(vColor, strength * vAlpha);
}