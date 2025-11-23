import Link from "next/link";

export default function Header() {
  return (
    <div className="flex items-center justify-center -mt-7 gap-3 py-6">
      <img
        className="h-24 w-24 object-contain"
        src="logo.png"
        alt="logo"
      />
      <div className="text-center">
        <h1 className="text-3xl font-extrabold font-serif uppercase text-gray-800">
          Al Rasheed Sons
        </h1>
        <h2 className="text-lg font-semibold  mr-28 italic text-gray-500 mt-1 tracking-wide">
           Clothing Brand
        </h2>
      </div>
    </div>
  );
}
