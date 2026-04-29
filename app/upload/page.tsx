"use client";

import { useRef, useState } from "react";

export default function UploadPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      alert("Uploaded!");
      window.location.href = "/documents";
    } else {
      alert("Upload failed");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-bold">Upload Document</h1>

        <p className="mb-4 text-sm text-gray-500">
          Supported: <b>.txt</b>
        </p>

        {/* Hidden input */}
        <input
          type="file"
          accept=".txt"
          ref={fileInputRef}
          className="hidden"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) {
              setFile(selected);
              setFileName(selected.name);
            }
          }}
        />

        {/* Button to trigger file picker */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="rounded border px-4 py-2 hover:bg-gray-100"
        >
          Choose File
        </button>

        {/* Show selected file */}
        {fileName && (
          <p className="mt-2 text-sm text-gray-600">
            Selected: {fileName}
          </p>
        )}

        {/* Upload button */}
        <button
          onClick={handleUpload}
          className="mt-4 rounded bg-black px-4 py-2 text-white"
        >
          {loading ? "Uploading..." : "Upload & Create Document"}
        </button>

        <div className="mt-6">
          <a href="/documents" className="text-blue-600 underline">
            Back to documents
          </a>
        </div>
      </div>
    </main>
  );
}