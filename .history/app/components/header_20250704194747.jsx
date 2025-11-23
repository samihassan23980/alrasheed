import Link from "next/link";

export default function Header() {
  return (
    <div className="flex items-center justify-center gap-6 py-6">
      <img
        className="h-24 w-24 object-contain rounded-full shadow-md"
        src="logo.png"
        alt="logo"
      />
      <div className="text-center">
        <h1 className="text-3xl font-extrabold tracking-widest uppercase text-gray-800">
          Al Rasheed Sons
        </h1>
        <h2 className="text-md italic text-gray-500 mt-1 tracking-wide">
          Premium Clothing Brand
        </h2>
      </div>
    </div>
  );
}
