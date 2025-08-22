interface props {
    name : string,
    email : string,
    occupation? : string,
    children : React.ReactNode
}
const Bio : React.FC<props> = ({name, email, occupation, children}) => {
    return (
        <div>
        <h1>Hello !</h1>
        <h1>My name is {name}</h1>
        {occupation? <h1>I'm {occupation}.........</h1>:<h1>No occupation</h1>}
              <h1>For contact : {email}</h1>
              <div>{children}</div>
        </div>
    
    )
}

export default Bio