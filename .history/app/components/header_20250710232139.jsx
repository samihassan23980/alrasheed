import Link from "next/link";

export default function Header() {
  return (
    <div className="bg-white">
      <Link href={`/`}>
        <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0 py-0 sm:gap-2 md:gap-3 md:py-4">
          <img
            className="h-20 w-20 sm:h-16 sm:w-20 object-contain"
            src="/logo.jpg"
            alt="logo"
          />
          <div className="text-center sm:text-left sm:ml-1">
            <h1 className="text-4xl sm:text-3xl font-extrabold font-serif uppercase text-gray-800 leading-tight">
              SAAD LALA
            </h1>
            <h2 className="text-sm sm:text-base font-semibold italic text-gray-500 mt-0.5 sm:mt-1 tracking-wide">
              Clothing Brand
            </h2>
          </div>
        </div>
      </Link>
    </div>
  );
}
