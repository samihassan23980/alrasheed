"use client";

import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

export default function Description({ data, handleData }) {
  const handleChange = (content) => {
    handleData("description", content);
  };

  return (
    <section className="flex flex-col gap-3 bg-white border p-4 rounded-xl h-full">
      <h1 className="font-semibold">Description</h1>
      <SunEditor
        setContents={data?.description || ""}
        onChange={handleChange}
        setOptions={{
          height: 200,
          buttonList: [
            ["formatBlock", "bold", "italic", "underline", "strike"],
            ["fontSize", "fontColor", "hiliteColor"],
            ["align", "list", "link", "image", "video"],
            ["removeFormat"],
          ],
        }}
        placeholder="Enter your description here..."
      />
    </section>
  );
}
