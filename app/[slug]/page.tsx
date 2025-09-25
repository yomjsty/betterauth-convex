// import { fetchQuery } from "convex/nextjs";
// import { api } from "@/convex/_generated/api";

import PostClient from "./_components/PostClient";

// type PostPageProps = {
//     params: Promise<{
//         slug: string;
//     }>;
// };

// export default async function PostPage({ params }: PostPageProps) {
//     const post = await fetchQuery(api.posts.getPostBySlug, {
//         slug: (await params).slug,
//     });

//     if (!post) {
//         return (
//             <div className="mx-auto max-w-3xl px-4 py-12">
//                 <h1 className="font-bold text-2xl">Post not found</h1>
//             </div>
//         );
//     }

//     return (
//         <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 font-sans">
//             <h1 className="font-bold text-3xl">{post.title}</h1>
//             <p className="text-muted-foreground text-sm">
//                 Ditulis oleh{" "}
//                 <span className="font-medium">
//                     {post.userInformation?.name || "Unknown"}
//                 </span>{" "}
//                 • {new Date(post.createdAt).toLocaleDateString("id-ID")}
//             </p>
//             <div className="prose max-w-none">{post.content}</div>
//         </article>
//     );
// }

export default function PostPage() {
    return <PostClient />;
}
