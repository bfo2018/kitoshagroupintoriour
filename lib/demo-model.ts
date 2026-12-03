/**
 * Public sample GLB used only when a design has no uploaded model yet —
 * enables WebXR / Scene Viewer testing on mobile during development.
 * Replace with Sanity `glbModel` assets in production.
 */
export const DEMO_FURNITURE_GLB =
  "https://modelviewer.dev/shared-assets/models/glTF-Sample-Models/2.0/SheenChair/glTF-Binary/SheenChair.glb";

export function resolveModelUrl(url?: string | null) {
  return url || DEMO_FURNITURE_GLB;
}
