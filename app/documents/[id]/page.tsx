import { PrismaClient } from "@prisma/client";
import EditorClient from "./EditorClient";

const prisma = new PrismaClient();

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const doc = await prisma.document.findUnique({
    where: { id },
  });

  if (!doc) {
    return <div className="p-8">Document not found</div>;
  }

  return <EditorClient doc={doc} />;
}