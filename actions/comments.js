"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function getComments(skillSlug) {
  return await db.comment.findMany({
    where: { skillSlug },
    orderBy: { createdAt: "desc" },
    select: { id: true, userName: true, content: true, createdAt: true },
  });
}

export async function addComment(skillSlug, content) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) throw new Error("User not found");

  await db.comment.create({
    data: {
      userId: user.id,
      userName: user.name || user.email || "User",
      skillSlug,
      content,
    },
  });

  revalidatePath(`/skills/${skillSlug}`);
}
