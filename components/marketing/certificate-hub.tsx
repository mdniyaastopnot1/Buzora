"use client";

import { useMemo, useState } from "react";
import { documents } from "@/lib/content/documents";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function CertificateHub() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = useMemo(
    () => documents.filter((doc) => doc.title.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-white">Business & Personal Documents</h1>
        <Input
          className="mt-6"
          placeholder="Search documents..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {filtered.map((doc, index) => (
          <Card key={doc.title} className="overflow-hidden">
            <button
              type="button"
              className="w-full text-left"
              onClick={() => setExpanded(expanded === index ? null : index)}
            >
              <h2 className="text-lg font-semibold text-white">{doc.title}</h2>
            </button>
            {expanded === index && (
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong className="text-white">Purpose:</strong> {doc.purpose}
                </p>
                <p>
                  <strong className="text-white">Eligibility:</strong> {doc.eligibility}
                </p>
                <p>
                  <strong className="text-white">Required Documents:</strong> {doc.requiredDocs.join(", ")}
                </p>
                <p>
                  <strong className="text-white">Fees:</strong> {doc.fees}
                </p>
                {doc.portal && (
                  <p>
                    <strong className="text-white">Apply Here:</strong>{" "}
                    <a href={doc.portal} target="_blank" rel="noopener noreferrer" className="text-primary">
                      Click Here
                    </a>
                  </p>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
