import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { skills } from "@/data/skills";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, GraduationCap, School, ExternalLink, ListChecks } from "lucide-react";

export async function generateStaticParams() {
  const params = [];
  for (const s of skills) {
    for (const c of s.courses || []) {
      if (c.courseSlug) params.push({ slug: s.slug, course: c.courseSlug });
    }
  }
  return params;
}

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({ params }) {
  const { slug, course } = await params;
  const skill = skills.find((s) => s.slug === slug);
  if (!skill) return notFound();
  const courseItem = (skill.courses || []).find((c) => c.courseSlug === course);
  if (!courseItem) return notFound();

  return (
    <section className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border">
        {skill.image && (
          <Image
            src={skill.image}
            alt={`${skill.title} banner`}
            width={1600}
            height={720}
            sizes="100vw"
            className="w-full h-56 md:h-72 object-cover object-center"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-background/20 to-transparent" />
        <div className="absolute inset-0 px-6 md:px-10 py-6 md:py-8 flex">
          <div className="mt-auto max-w-3xl">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">{courseItem.title}</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
              {skill.title} • {courseItem.level} • {courseItem.duration}
            </p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-3">
            <Link href={`/skills/${skill.slug}`}>
              <Button variant="secondary"><ArrowLeft className="mr-2 h-4 w-4" /> Back to {skill.title}</Button>
            </Link>
            <a href={courseItem.url} target="_blank" rel="noreferrer">
              <Button><ExternalLink className="mr-2 h-4 w-4" /> Open course</Button>
            </a>
          </div>
        </div>
      </div>
      <div className="md:hidden flex items-center gap-3">
        <Link href={`/skills/${skill.slug}`}>
          <Button variant="outline" size="sm"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
        </Link>
        <a href={courseItem.url} target="_blank" rel="noreferrer">
          <Button size="sm"><ExternalLink className="mr-2 h-4 w-4" /> Open</Button>
        </a>
      </div>

      {/* Meta */}
      <Card className="bg-gradient-to-b from-background/50 to-background/80">
        <CardContent className="py-5 flex flex-wrap gap-3 items-center">
          <Badge variant="secondary" className="flex items-center gap-1"><School className="h-3.5 w-3.5" /> {courseItem.provider}</Badge>
          <Badge variant="outline" className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {courseItem.duration}</Badge>
          <Badge
            className={`flex items-center gap-1 ${
              courseItem.level === 'Beginner' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' :
              courseItem.level === 'Intermediate' ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' :
              'bg-sky-500/15 text-sky-400 border-sky-500/30'
            }`}
            variant="outline"
          >{courseItem.level}</Badge>
        </CardContent>
      </Card>

      {/* Description + Syllabus */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><GraduationCap className="h-5 w-5" /> What you'll learn</h2>
            <p className="text-muted-foreground leading-7">{courseItem.description || `Explore ${courseItem.title} in depth with hands-on examples and best practices.`}</p>
            {Array.isArray(courseItem.syllabus) && courseItem.syllabus.length > 0 && (
              <div>
                <h3 className="text-base font-medium mb-2 flex items-center gap-2"><ListChecks className="h-4 w-4" /> Syllabus highlights</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {courseItem.syllabus.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="text-base font-semibold">Get started</h3>
            <p className="text-sm text-muted-foreground">Open the provider course page to enroll or continue learning.</p>
            <a href={courseItem.url} target="_blank" rel="noreferrer">
              <Button className="w-full"><ExternalLink className="mr-2 h-4 w-4" /> Open course</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
