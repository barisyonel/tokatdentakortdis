import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/posts";

export function PostList({ posts, level: H = "h3" }: { posts: Post[]; level?: "h2" | "h3" }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}><Link href={`/blog/${p.slug}`}>
          <span className="post-photo"><Image src={p.image} alt="" width={1536} height={1024} sizes="(max-width: 800px) 92vw, 46vw" /></span>
          <H>{p.title}</H>
          <span className="doctor-meta">{p.summary}</span>
        </Link></li>
      ))}
    </ul>
  );
}
