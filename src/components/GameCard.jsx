function GameCard({ name, rating, genre}) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Ocena: {rating}</p>
            <p>Gatunek: {genre}</p>
        </div>
    )
}

export default GameCard