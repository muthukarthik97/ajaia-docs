import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { title, content } = await req.json();

    const doc = await prisma.document.create({
      data: {
        title,
        content,
      },
    });

    return NextResponse.json(doc);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}