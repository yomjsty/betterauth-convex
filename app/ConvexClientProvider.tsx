"use client";

import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import { ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";
import { authClient } from "@/lib/auth-client";
import { env } from "@/lib/env/client";

const convex = new ConvexReactClient(env.NEXT_PUBLIC_CONVEX_URL);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
    return (
        <ConvexBetterAuthProvider authClient={authClient} client={convex}>
            {children}
        </ConvexBetterAuthProvider>
    );
}

// "use client";

// import { ConvexProvider, ConvexReactClient } from "convex/react";
// import type { ReactNode } from "react";
// import { env } from "@/lib/env/client";

// const convex = new ConvexReactClient(env.NEXT_PUBLIC_CONVEX_URL);

// export function ConvexClientProvider({ children }: { children: ReactNode }) {
//     return <ConvexProvider client={convex}>{children}</ConvexProvider>;
// }
