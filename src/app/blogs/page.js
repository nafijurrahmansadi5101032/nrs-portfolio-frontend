import { getBlogs } from "@/lib/api";
import BlogsClient from "@/components/BlogsClient";

export default async function BlogPage() {
  const blogs = await getBlogs();

  return <BlogsClient initialPosts={blogs} />;
}