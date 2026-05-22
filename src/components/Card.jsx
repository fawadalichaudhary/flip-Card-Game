function Card({ item, handleClick }) {

    return (
        <div className="grid grid-cols-4 gap-2 p-4 w-3xl">
            <div
                onClick={handleClick}
                className="h-20 w-20 bg-amber-300 flex items-center justify-center"
            >
                {item}
            </div>
        </div>
    )
}

export default Card