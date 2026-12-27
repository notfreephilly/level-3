
type CompanyType = {
    name: string;
}


export const Footer = (props: CompanyType) => {


    return (
        <footer>
            <div className="border-t w-full border-gray-400 mt-4"></div>
            <div className="flex flex-col justify-center gap-2 md:flex-row md:justify-between items-center p-2 min-h-auto mt-2">
                {/* company name */}
                <div>
                    <p className="italic">© {new Date().getFullYear()} {props.name}</p>
                </div>
                {/* currency */}
                <div>
                    <p>Prices in USD</p>
                </div>
            </div>
        </footer>
    )
}