import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { docId, email } = await req.json();

    if (!docId || !email) {
      return NextResponse.json({ error: "Document ID and email are required" }, { status: 400 });
    }

    const doc = await prisma.document.findUnique({
      where: { id: docId },
    });

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    const existing = doc.sharedWith
      ? doc.sharedWith.split(",").map((e) => e.trim()).filter(Boolean)
      : [];

    const updatedEmails = Array.from(new Set([...existing, email.trim()]));

    const updated = await prisma.document.update({
      where: { id: docId },
      data: {
        sharedWith: updatedEmails.join(","),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to share" }, { status: 500 });
  }
}