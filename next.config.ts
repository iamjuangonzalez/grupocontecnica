import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// 90 para las galerías de proyectos (fotos de obra se veían borrosas a 75, el default).
	images: { qualities: [75, 90] },
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
