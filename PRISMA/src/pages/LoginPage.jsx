import Login from "../components/Login";
import {Register} from "../components/Register";
import { useState } from "react";
import "./LoginPage.css"
import Hello from "../components/Hello";

function LoginPage() {

    const [account, setAccount] = useState(false);

    const [pos, setPos] = useState(false);

    const handlePos = () => {
        setPos(!pos)
    }

    const handleAccount = () => {
        setAccount(!account)
        handlePos();
    }

    return (
        <main className="fondo">
            <section
                className= {`contenedor ${pos ? "active" : "no-active"}`} >
                {account? <Register/> : <Login/> }
            </section>

            <section
                className={`hola ${pos ? "active" : "no-active"}`} >
            <Hello
                handleAccount = {handleAccount}
                account = {account}
            />
            </section>

        </main> 
    )
}

export default LoginPage