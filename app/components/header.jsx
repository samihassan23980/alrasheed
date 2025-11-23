import Link from "next/link";

export default function Header() {
  return (
    <div className="bg-white">
      <Link href={`/`}>
        <div className="flex flex-col sm:flex-row items-center -mt-3.5 justify-center gap-2 py-4">
          <img
            className="h-20 w-20 object-contain"
            src="/logo.jpg"
            alt="logo"
          />
          <div className="text-center">
            <h1 className=" text-2xl md:text-4xl font-extrabold font-serif uppercase text-black leading-tight">
              SAAD LALA
            </h1>
            <h2 className="text-md font-semibold pr-4 italic text-gray-500 -mt-1.5 tracking-wide">
              Clothing Brand
            </h2>
          </div>
        </div>
      </Link>
    </div>
  );
}
