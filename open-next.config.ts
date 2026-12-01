import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
	// Enable R2 incremental cache after adding a payment method + bucket:
	// https://opennext.js.org/cloudflare/caching
});
