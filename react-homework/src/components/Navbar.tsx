

export const Navbar = () => {
    const navLinks = [{ label: "Shop", href: "/" }, { label: "Contact", href: "/" }, { label: "Favorites", href: "/" }, { label: "Cart", href: "/" },]

    return (
        <nav className="flex flex-col gap-2 md:flex-row w-full items-center justify-between m-auto p-3 border-b border-green-500">
            <a href="/"><h1 className="text-3xl font-bold">Summit<span className="text-green-500 italic text-[2.3rem]">Gear</span> Market</h1></a>


            <ul className="flex justify-center flex-wrap items-center sm:gap-3 md:gap-8">
                {navLinks.map((link) => {
                    return <li key={link.label}><a className="p-2 inline-block text-gray-700 font-semibold hover:text-gray-400" href={link.href} >{link.label}</a></li>
                })}
            </ul>
        </nav>
    )
}