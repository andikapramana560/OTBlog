"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2, Calendar as CalendarIcon, PlusCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

// Mock action to simulate network delay
async function mockSubmit() {
  return new Promise(resolve => setTimeout(resolve, 1000));
}

export function PostForm({ post, dictionary, lang }: { post?: BlogPost, dictionary: Dictionary['postForm'], lang: Locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [date, setDate] = useState<Date | undefined>(
    post ? new Date(post.date) : new Date()
  );
  const [sources, setSources] = useState<string[]>(post?.sources || ['']);
  const { toast } = useToast();

  const handleSourceChange = (index: number, value: string) => {
    const newSources = [...sources];
    newSources[index] = value;
    setSources(newSources);
  };

  const addSource = () => {
    setSources([...sources, '']);
  };

  const removeSource = (index: number) => {
    if (sources.length > 1) {
      const newSources = sources.filter((_, i) => i !== index);
      setSources(newSources);
    } else {
      // If it's the last one, just clear it
      setSources(['']);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startTransition(async () => {
      await mockSubmit();
      toast({
        title: post ? dictionary.toast.postUpdatedTitle : dictionary.toast.postCreatedTitle,
        description: dictionary.toast.postSaved,
      });
      router.push(`/${lang}/admin`);
      router.refresh(); // In a real app, this would show the updated data
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base">{dictionary.title.label}</Label>
            <Input id="title" defaultValue={post?.title} placeholder={dictionary.title.placeholder} required className="text-base" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="author" className="text-base">{dictionary.author.label}</Label>
              <Input id="author" defaultValue={post?.author} placeholder={dictionary.author.placeholder} required className="text-base" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-base">{dictionary.date.label}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal text-base md:text-sm",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>{dictionary.date.placeholder}</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
               <Input type="hidden" name="date" value={date ? format(date, 'yyyy-MM-dd') : ''} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="image" className="text-base">{dictionary.picture.label}</Label>
            <Input id="image" defaultValue={post?.image.src} placeholder={dictionary.picture.placeholder} required className="text-base" />
          </div>
          <div className="space-y-4">
            <Label className="text-base">{dictionary.sources.label}</Label>
            {sources.map((source, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  name={`source-${index}`}
                  value={source}
                  onChange={(e) => handleSourceChange(index, e.target.value)}
                  placeholder={dictionary.sources.placeholder}
                  className="text-base"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSource(index)}
                  className="text-destructive hover:text-destructive"
                  aria-label={dictionary.sources.removeAriaLabel}
                >
                  <XCircle className="h-5 w-5" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addSource}>
              <PlusCircle className="mr-2 h-4 w-4" />
              {dictionary.sources.add}
            </Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="content" className="text-base">{dictionary.content.label}</Label>
            <Textarea
              id="content"
              defaultValue={post?.content.trim()}
              placeholder={dictionary.content.placeholder}
              required
              className="min-h-[400px] text-base"
            />
             <p className="text-sm text-muted-foreground">
                {dictionary.content.hint}
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="ghost" asChild>
            <Link href={`/${lang}/admin`}>{dictionary.buttons.cancel}</Link>
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {post ? dictionary.buttons.update : dictionary.buttons.create}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
