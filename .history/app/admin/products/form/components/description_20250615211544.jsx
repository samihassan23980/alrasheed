"use client";

import { RichTextEditor } from "@mantine/rte";

export default function Description({ data, handleData }) {
  const handleChange = (value) => {
    handleData("description", value);
  };

  return (
    <section className="flex flex-col gap-3 bg-white border p-4 rounded-xl h-full">
      <h1 className="font-semibold">Description</h1>
      <RichTextEditor
        value={data?.description}
        onChange={handleChange}
        placeholder="Enter your description here..."
        controls={[
          ['h1', 'h2', 'h3'],
          ['bold', 'italic', 'underline', 'strike', 'blockquote'],
          ['unorderedList', 'orderedList'],
          ['link'],
          ['color', 'backgroundColor'],
          ['clean'],
        ]}
      />
    </section>
  );
}
