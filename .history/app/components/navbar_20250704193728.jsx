import Link from "next/link";
import Header from "./header";

export default function NavBar() {
  const menuList = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About",
      link: "/about-us",
    },
    {
      name: "Contact",
      link: "/contact-us",
    },
  ];

  return (
    <nav className=" py-3 px-4 md:py-4 md:px-16 flex items-end justify-end">
      <div className="hidden md:flex gap-2 font-semibold">{menuList.map((item) => (
        <Link key={item.name} href={item.link}>
          <button className="text-md px-4 py-2 rounded-lg hover:bg-gray-50">
            {item.name}
          </button>
        </Link>
      ))}
      <Link className="bg-black text-white px-5 font-bold py-1.5 rounded-full" href={"/login"}>
      <button>Login</button>
      </Link>
 
     <div>
      <Header/>
     </div>

      </div>
    </nav>
  );
}
