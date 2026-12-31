

export const Navbar = ({ theme, setTheme, favoriteCount }: { theme: string, setTheme: (nextTheme: "light" | "dark") => void, favoriteCount: number }) => {
    const navLinks = [{ label: "Shop", href: "/" }, { label: "Contact", href: "/" }, { label: "Favorites", href: "/" }, { label: "Cart", href: "/" },]

    const toggleTheme = () => {
        if (theme === 'light') {
            setTheme('dark')
        } else {
            setTheme('light')
        }
    }

    const toggleIcon = theme === 'light' ? "🌙" : "☀️"


    return (
        <nav className="flex flex-col gap-2 md:flex-row w-full items-center justify-between m-auto p-3 border-b border-green-500">
            <a href="/"><h1 className="text-3xl font-bold">Summit<span className="text-green-500 italic text-[2.3rem]">Gear</span> Market</h1></a>


            <ul className="flex justify-center flex-wrap items-center sm:gap-3 md:gap-8">
                {navLinks.map((link) => {
                    return <li key={link.label}><a className="p-2 inline-block text-gray-700 font-semibold hover:text-gray-400" href={link.href} >
                        {link.label}
                        {link.label === "Favorites" && ` (${favoriteCount})`}

                    </a></li>
                })}
                <button
                    onClick={toggleTheme}
                    className="cursor-pointer"
                >{toggleIcon}</button>
            </ul>

        </nav>
    )
}