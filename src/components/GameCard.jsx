function GameCard({ name, rating, genre}) {
    return (
        <div className="bg-red-950 p-1 m-2 rounded-xl">
            <h2 className="font-bold">{name}</h2>
            <p>Ocena: {rating}</p>
            <p>Gatunek: {genre}</p>
        </div>
    )
}

export default GameCard