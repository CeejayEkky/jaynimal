
export const Cards = ({card, onClick}) => {
    return (
        <div 
        className={`card ${card.isFlipped ? "flipped" : ""} 
        ${card.isSimilar ? "similar" : ""}`}
        onClick={() => onClick(card)}>
            <div className="card-front">?</div>
            <div className="card-back">{card.val}</div>
        </div>
    )
}