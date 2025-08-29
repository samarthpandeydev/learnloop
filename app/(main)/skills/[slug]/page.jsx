import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { skills } from "@/data/skills";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { getComments, addComment } from "@/actions/comments";
import { ArrowLeft, Clock, GraduationCap, School, ExternalLink, MessageSquare } from "lucide-react";

export async function generateStaticParams() {
  return skills.map((s) => ({ slug: s.slug }));
}

export const dynamic = "force-dynamic"; // always render on server so comments are fresh

export default async function SkillDetailPage({ params }) {
  const { slug } = await params;
  const skill = skills.find((s) => s.slug === slug);
  if (!skill) return notFound();

  const comments = await getComments(slug);

  async function postComment(formData) {
    "use server";
    const content = formData.get("content");
    if (!content || String(content).trim().length === 0) return;
    await addComment(slug, String(content).trim());
  }

  return (
    <section className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero with overlay */}
      <div className="relative overflow-hidden rounded-2xl border">
        {skill.image && (
          <Image
            src={skill.image}
            alt={`${skill.title} banner`}
            width={1600}
            height={720}
            sizes="100vw"
            className="w-full h-64 md:h-80 object-cover object-center"
            priority
          />
        )}
        {/* Scrims for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_60%_at_50%_40%,transparent,rgba(0,0,0,0.25))]" />

        {/* Content anchored bottom-left, no boxy patch */}
        <div className="absolute inset-0 px-6 md:px-10 py-6 md:py-8 flex">
          <div className="mt-auto max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">{skill.title}</h1>
            <p className="text-sm md:text-base text-muted-foreground drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] mt-2">{skill.description}</p>
          </div>
          <div className="ml-auto hidden md:block">
            <Link href="/skills">
              <Button variant="secondary" className="bg-background/70 supports-[backdrop-filter]:backdrop-blur-sm">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="md:hidden">
        <Link href="/skills">
          <Button variant="outline" size="sm"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
        </Link>
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3 items-stretch">
        {skill.courses.map((c) => {
          const levelBadge = c.level === 'Beginner'
            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
            : c.level === 'Intermediate'
            ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
            : 'bg-sky-500/15 text-sky-400 border-sky-500/30';

          const levelAccent = c.level === 'Beginner'
            ? 'after:bg-emerald-400/70'
            : c.level === 'Intermediate'
            ? 'after:bg-amber-400/70'
            : 'after:bg-sky-400/70';

          const inner = (
            <Card
              key={c.title}
              className={`group relative h-full flex flex-col transition-all border bg-gradient-to-b from-background/60 to-background/80 hover:shadow-xl hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-primary/40 ${levelAccent} after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:rounded-t-xl
              before:absolute before:inset-0 before:rounded-xl before:p-[1px] before:bg-[linear-gradient(135deg,rgba(80,80,255,0.35),rgba(80,200,255,0.25),rgba(120,255,200,0.25))] before:opacity-0 group-hover:before:opacity-100 before:transition-opacity`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-[17px] font-semibold leading-snug flex items-start gap-2">
                  <GraduationCap className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{c.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="flex items-center gap-1"><School className="h-3.5 w-3.5" /> {c.provider}</Badge>
                  <span className="text-xs text-muted-foreground">•</span>
                  <Badge variant="outline" className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.duration}</Badge>
                  <span className="text-xs text-muted-foreground">•</span>
                  <Badge className={`flex items-center gap-1 ${levelBadge}`} variant="outline">{c.level}</Badge>
                </div>

                {/* Footer bar CTA */}
                <div className="mt-auto">
                  <a href={c.url} target="_blank" rel="noreferrer" aria-label={`Open ${c.title} course`}>
                    <Button className="w-full justify-center bg-muted hover:bg-muted/80" variant="secondary">
                      Open course <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          );

          // If course has a slug, make the whole card clickable to go to internal detail page
          return c.courseSlug ? (
            <Link key={c.title} href={`/skills/${skill.slug}/${c.courseSlug}`} className="block focus:outline-none">
              <div className="cursor-pointer">{inner}</div>
            </Link>
          ) : (
            inner
          );
        })}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2"><MessageSquare className="h-6 w-6" /> Discussion</h2>
        <form action={postComment} className="space-y-3 max-w-2xl">
          <Textarea name="content" placeholder="Share your thoughts, tips, or ask a question..." rows={4} className="min-h-28" />
          <div className="flex items-center gap-3">
            <Button type="submit">Post comment</Button>
            <p className="text-xs text-muted-foreground">Your name shows from your profile.</p>
          </div>
        </form>

        <div className="space-y-4 max-w-2xl">
          {comments.length === 0 && (
            <div className="rounded-md border p-6 text-sm text-muted-foreground">
              No comments yet. Be the first to start the discussion.
            </div>
          )}
          {comments.map((c) => (
            <div key={c.id} className="rounded-md border p-4 bg-muted/30">
              <div className="flex items-center justify-between">
                <p className="font-medium">{c.userName || "User"}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(c.createdAt).toLocaleString()}
                </p>
              </div>
              <p className="mt-2 text-sm whitespace-pre-wrap leading-6">{c.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
