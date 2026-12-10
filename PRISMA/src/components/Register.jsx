import { useState } from "react";
import "./Register.css"

export function Register () {

   const [formData, setFormData] = useState({
       user: "",
       email:"",
       password: "",
       confirmPassword:"",
   })
   
   const handleChange = (e) => {
       setFormData({
           ...formData,
           [e.target.name]: e.target.value
       })
   }
   
    return (
        <section className="r-container">
            <form className="form">
                    <h1> Crear cuenta </h1>   
                
                <label>
                    Nombre de usuario
                    <input
                        type="text"
                        name="user"
                        value={formData.user}
                        placeholder="Nombre de usuario"
                        onChange={handleChange}
                    />
                </label>
                
                <label>
                    Correo electrónico
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        placeholder="@gmail.com"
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

                <label>
                    Confirmar contraseña
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        placeholder="Confirmar contraseña"
                        onChange={handleChange}
                    />
                </label>

                <button type="submit">
                    Registrarse
                </button>  

            </form>
        </section>
    )
}