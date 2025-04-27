import Link from "next/link";

const Header = () => {
  interface navItem {
    name: string;
    path: string;
  }
  const navItems: navItem[] = [
    { name: "Beranda", path: "/" },
    { name: "Paket Joki", path: "/priceJockey" },
    { name: "Masuk", path: "/login" },
    { name: "Daftar", path: "/register" },
  ];
  return (
    <header>
      <nav className="fixed w-full bg-amber-950 flex justify-around items-center p-4">
        {navItems.map((item) => (
          <div key={item.path}>
            <Link className="" href={item.path}>
              {item.name}
            </Link>
          </div>
        ))}
        <input className="bg-white text-black p-1 rounded pl-2" type="search" placeholder="Cari game..."></input>
      </nav>
    </header>
  );
};
export default Header;
