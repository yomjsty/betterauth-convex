"use client";

import { SignoutButton } from "@/components/signout-button";
import { authClient } from "@/lib/auth-client";

export default function Dashboard() {
    const { data: session, isPending } = authClient.useSession();

    if (isPending) {
        return <div>Loading...</div>;
    }

    if (!session) {
        return <div>Not logged in</div>;
    }

    return (
        <div>
            Dashboard {session.user.id}
            <SignoutButton description="Sign out" />
        </div>
    );
}
