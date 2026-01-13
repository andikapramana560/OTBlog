import { PostForm } from "@/components/post-form";

export default function NewPostPage() {
  return (
    <div>
      <h2 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">Create New Post</h2>
      <PostForm />
    </div>
  );
}
