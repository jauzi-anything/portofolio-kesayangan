"use client";

import { useState } from "react";
import { savePublications } from "@/app/admin/actions";
import { PUBLICATION_KINDS, type Publication } from "@/lib/types";
import { Card, FileInput, Rows, SaveBar, Select, TextArea, TextInput, useSave } from "./fields";

const blank: Publication = {
  kind: "paper",
  title: "",
  issuer: "",
  year: "",
  authors: "",
  identifier: "",
  description: "",
  image: "",
  url: "",
};

export function PublicationsForm({ initial }: { initial: Publication[] }) {
  const [items, setItems] = useState(initial);
  const { pending, status, save } = useSave(() => savePublications(items));

  return (
    <div className="flex flex-col gap-6">
      <Card title="Entries" description="The section is hidden while the list is empty. Use the arrows to set the order.">
        <Rows label="Publications" items={items} onChange={setItems} blank={blank} max={20} addLabel="Add entry">
          {(item, update) => (
            <>
              <Select label="Kind" value={item.kind} onChange={(kind) => update({ kind: kind as Publication["kind"] })} options={PUBLICATION_KINDS} />
              <TextInput label="Year" value={item.year} onChange={(year) => update({ year })} placeholder="2026" />
              <div className="sm:col-span-2">
                <TextInput label="Title" value={item.title} onChange={(title) => update({ title })} />
              </div>
              <TextInput label="Issuer" hint="Journal or conference, DJKI, university, or certificate issuer." value={item.issuer} onChange={(issuer) => update({ issuer })} />
              <TextInput label="Authors" hint="Optional." value={item.authors} onChange={(authors) => update({ authors })} />
              <TextInput label="Identifier" hint="DOI, HKI registration number, or credential ID." value={item.identifier} onChange={(identifier) => update({ identifier })} />
              <FileInput label="Link or PDF" hint="DOI link, repository page, or an uploaded PDF." kind="pdf" value={item.url} onChange={(url) => update({ url })} />
              <div className="sm:col-span-2">
                <TextArea label="Description" rows={2} value={item.description} onChange={(description) => update({ description })} />
              </div>
              <div className="sm:col-span-2">
                <FileInput label="Image" hint="Optional: cover, certificate scan, or first page. Or a path like /images/publications/cover.webp." value={item.image} onChange={(image) => update({ image })} />
              </div>
            </>
          )}
        </Rows>
      </Card>
      <SaveBar pending={pending} status={status} onSave={save} viewHref="/#publications" />
    </div>
  );
}
