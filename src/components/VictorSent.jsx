export const VictorSent = ({ moves }) => {
    return (
        <div className="victory">
            <h2>Congratulations!</h2>
            <p>With {moves} attempts, you successfully won the game 🐱!</p>
        </div>
    )
}