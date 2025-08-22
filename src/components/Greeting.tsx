import type { FC } from "react"

interface GreetingProps {
    city : string
}

// const Greeting = (props : GreetingProps) => {
// const Greeting: React.FC<GreetingProps> = (props) => {
const Greeting : FC<GreetingProps> = ({city}) => {
// console.log('props', props)
    return (
        <div>
            <h1 className="message" style={{backgroundColor : 'blue'}}>Welcome to {city}</h1>
            <h1 className="message" style={{backgroundColor : 'blue'}}>Welcome to {city}</h1>
        </div>
    )
}

export default Greeting