import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { useAuth } from "../context/AuthContext";


function Login() {

    const { handleLogin } = useAuth()

const [formData, setFormData] = useState({
    user: "",
    password: "",
})

const handleSubmit = (e) => {
    handleLogin(formData)
}

const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    })
}

return (

    <section className="container">
        <form className="form">
            <h1>Iniciar sesión</h1>

            <label>
                Usuario
                <input
                    type="text"
                    name="user"
                    value={formData.user}
                    placeholder="Nombre de usuario"
                    onChange={handleChange}
                />
            </label>

            <label>
                Contraseña
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Contraseña"
                    onChange={handleChange}
                />
            </label>

            <button type="submit">
                Acceder
            </button>  

        </form >

    </section >
    
    )

}
export default Login;
