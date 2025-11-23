import Link from "next/link";

export default function Header() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center sm:-mt-9 gap-3 py-6">
      <img
        className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
        src="logo.png"
        alt="logo"
      />
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm; sm:text-3xl font-extrabold font-serif uppercase text-gray-800">
          Al Rasheed Sons
        </h1>
        <h2 className="text-base sm:text-lg font-semibold italic text-gray-500 mt-1 tracking-wide">
          Clothing Brand
        </h2>
      </div>
    </div>
  );
}
