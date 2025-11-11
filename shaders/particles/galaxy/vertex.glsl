// Generic particle vertex shader
// Used for fireworks and morphing effects

uniform float uTime;
uniform float uSize;

varying vec3 vColor;
varying float vAlpha;

void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    
    // Add pulsing effect based on time and position
    float pulse = sin(uTime * 2.0 + position.x * 10.0) * 0.1;
    modelPosition.y += pulse;
    
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    
    gl_Position = projectedPosition;
    
    // Size based on distance from camera
    gl_PointSize = uSize * (1.0 / -viewPosition.z);
    
    // Pass data to fragment shader
    vColor = color;
    vAlpha = 1.0;
}