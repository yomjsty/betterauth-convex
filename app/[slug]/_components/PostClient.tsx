"use client";

import { useQuery } from "convex/react";
import { useParams } from "next/navigation";
import { api } from "@/convex/_generated/api";

export default function PostClient() {
    const params = useParams<{ slug: string }>();
    const slug = params.slug;
    const post = useQuery(api.posts.getPostBySlug, { slug });

    console.log("post:", post);
    console.log("slug:", slug);

    if (post === undefined) {
        return <p>Loading...</p>;
    }

    if (post === null) {
        return <h1>Post not found</h1>;
    }

    return (
        <article className="font-sans">
            <h1>{post.title}</h1>
            <p>
                Ditulis oleh {post.userInformation?.name || "Unknown"} •{" "}
                {new Date(post.createdAt).toLocaleDateString("id-ID")}
            </p>
            <div>{post.content}</div>
        </article>
    );
}
