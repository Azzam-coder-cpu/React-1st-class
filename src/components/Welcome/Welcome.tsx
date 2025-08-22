const Welcome = () => {
    return (
        <div className="container">
            <h1>Welcome to My Tech Park</h1>
            <p>
                This is a paragraph with <strong>bold text</strong> and 
                <em>italic text</em>
            </p>
            <ul>
                <li>First item</li>
                <li>Second item</li>
                <li>Third item</li>
            </ul>
            <label htmlFor ="name" > Name</label>
            <input type="text" name="John" id="name"></input>
        </div>
    )
}
export default Welcome