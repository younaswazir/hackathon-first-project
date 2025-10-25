const Card = ({children, className}) => {
    return <div className={`card-container shadow-md rounded-md p-4 border ${className}`}>
        {children}
    </div>
}

export default Card;