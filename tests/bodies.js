// How many bodies are drawn, in whatever form. Each of them has one shadow.
export const bodies = (scene) => scene.children.reduce((sum, mesh) => sum + (mesh.stream && mesh.name !== "shadow" ? mesh.count : 0), 0);
