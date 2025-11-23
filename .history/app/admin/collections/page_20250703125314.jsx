"use client";

import Form from "./components/Form";
import ListView from "./components/ListView";

export default function Page() {
  return (
    <main className="p-5 flex flex-col md:flex-row gap-5">
      <div className="md:w-1/3">
        <Form />
      </div>
      <div className="md:flex-1 px-3.5 overflow-auto">
        <ListView />
      </div>
    </main>
  );
}
