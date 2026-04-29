import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

const CURRENT_USER = "karthik@ajaia.com";

function DocumentCard({ doc, label }: any) {
  return (
    <Link
      href={`/documents/${doc.id}`}
      className="mb-4 block rounded border p-4 hover:bg-gray-50"
    >
      <div className="flex justify-between">
        <h3 className="font-semibold">{doc.title}</h3>
        <span className="text-xs text-gray-500">{label}</span>
      </div>

      <p className="mt-1 text-xs text-gray-500">
        Owner: {doc.ownerEmail}
      </p>

      <div
        className="mt-2 text-sm text-gray-700"
        dangerouslySetInnerHTML={{ __html: doc.content }}
      />
    </Link>
  );
}

export default async function DocumentsPage() {
  const myDocs = await prisma.document.findMany({
    where: { ownerEmail: CURRENT_USER },
    orderBy: { createdAt: "desc" },
  });

  const sharedDocs = await prisma.document.findMany({
    where: {
      sharedWith: {
        contains: CURRENT_USER,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Documents</h1>

          <div className="flex gap-4">
            <Link href="/upload" className="text-blue-600 underline">
              Upload
            </Link>
            <Link href="/editor" className="text-blue-600 underline">
              Create New
            </Link>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-semibold">My Documents</h2>

          {myDocs.length === 0 ? (
            <p className="text-sm text-gray-500">No owned documents yet.</p>
          ) : (
            myDocs.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} label="Owned" />
            ))
          )}
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold">Shared With Me</h2>

          {sharedDocs.length === 0 ? (
            <p className="text-sm text-gray-500">No shared documents yet.</p>
          ) : (
            sharedDocs.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} label="Shared" />
            ))
          )}
        </section>
      </div>
    </main>
  );
}