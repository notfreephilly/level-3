

export const EmptyState = ({ message }: { message: String }) => {
    return (

        <div className="flex flex-col justify-center items-center border border-dashed border-gray-400 bg-white m-2 p-6">
            <h3 className="text-2xl font-extrabold">{message}</h3>
            <p className="text-gray-500 italic">Nothing matches this section. Check back soon!</p>
        </div>

    )
}