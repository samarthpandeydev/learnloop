import Link from "next/link";
import Image from "next/image";
import { skills } from "@/data/skills";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Skills | AI Career Coach",
  description: "Explore top tech skills and curated learning paths.",
};

export default function SkillsPage() {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Top Tech Skills</h1>
        <p className="text-muted-foreground mt-2">
          Curated learning paths with high‑quality courses.
        </p>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Card key={s.slug} className="h-full overflow-hidden transition hover:shadow-lg hover:border-primary/30 flex flex-col">
            {s.image && (
              <div className="relative h-44 md:h-48 w-full overflow-hidden rounded-t-xl">
                <Image
                  src={s.image}
                  alt={`${s.title} banner`}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover object-center"
                  priority={i < 3}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
              </div>
            )}
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between gap-3">
                <span className="leading-tight">{s.title}</span>
                <Badge variant="secondary">{s.courses.length} courses</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex-1 flex flex-col">
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{s.description}</p>
              <div className="mt-auto">
                <Link href={`/skills/${s.slug}`}>
                  <Button className="w-full" variant="secondary">View details</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
