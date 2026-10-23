import {usestate} from "react"

export default function form()
{
    const {name, setName} = useState("");

    function handelSubmit(e)
    {
        e.preventDefault();
        console.log(name);
    }
    return (
        <form>
            <input 
            value={name}
            onchange={(e) => setName(e.target.value)}
            placeholder="input your name"
            />
            <button>Submit</button>
        </form>
    )
}