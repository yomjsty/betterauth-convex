import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        SITE_URL: z.url(),
        CONVEX_DEPLOYMENT: z.url(),
    },

    experimental__runtimeEnv: process.env,
});
