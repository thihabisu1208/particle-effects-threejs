// Galaxy vertex shader
// Runs for each particle vertex
// Calculates final position and size

uniform float uTime;
uniform float uSize;

attribute float aScale;

varying vec3 vColor;

void main() {
    // Get model position from geometry
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    
    // Rotate galaxy around Y axis based on time
    float angle = uTime * 0.1;
    float cosAngle = cos(angle);
    float sinAngle = sin(angle);
    
    // Apply rotation matrix
    modelPosition.x = cosAngle * position.x - sinAngle * position.z;
    modelPosition.z = sinAngle * position.x + cosAngle * position.z;
    
    // Transform to view space (camera space)
    vec4 viewPosition = viewMatrix * modelPosition;
    
    // Project to screen space
    vec4 projectedPosition = projectionMatrix * viewPosition;
    
    gl_Position = projectedPosition;
    
    // Calculate point size with distance attenuation
    // Farther particles appear smaller
    gl_PointSize = uSize * aScale * (1.0 / -viewPosition.z);
    
    // Pass color to fragment shader
    vColor = color;
}