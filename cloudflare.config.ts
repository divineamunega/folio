import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "folio",
		domains: ["divinne.dev"],
		// Keep the old URL up: links and dev.to posts still point at it.
		workersDev: true,
		previewUrls: true,
		compatibilityDate: "2026-09-23",
		compatibilityFlags: [
			"nodejs_compat",
			"global_fetch_strictly_public",
		],
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
			// Blog likes. Schema lives in migrations/.
			LIKES_DB: bindings.d1({ id: "ad951ff7-a26e-4dbb-996d-97b39936b8b3" }),
		},
	},
});
