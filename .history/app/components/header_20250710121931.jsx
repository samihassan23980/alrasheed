import { Link } from "lucide-react";

export default function Header() {
  return (
    <div className="sticky top-0 z-30 bg-white">
      <Link href={`/`}>
        <div className="flex overflow-hidden flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 py-4 sm:py-2">
          <img
            className="h-20 w-20 sm:h-16 sm:w-24 object-contain"
            src="logo.jpg"
            alt="logo"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-3xl font-extrabold font-serif uppercase text-gray-800 leading-tight">
              SAAD LALA
            </h1>
            <h2 className="text-sm sm:text-lg font-semibold px-4 italic text-gray-500 mt-0.5 sm:mt-1 tracking-wide">
              Clothing Brand
            </h2>
          </div>
        </div>
      </Link>
    </div>
  );
}
