import "./Hello.css"

function Hello ({handleAccount, account}) {

return (
    
    <section className="hello">

    <h1>
        {account? "Inicia sesión" : "Si no tienes cuenta, registrate"}
    </h1>

    <h2>
        {`${account?  "Iniciando sesión":"Al registrarte"} obtendrás todos los benefícios de nuestra tienda online`}
    </h2>

            <button onClick={handleAccount}>
                {account ? "Iniciar sesión" : "Registrarse"}
            </button>  

    </section>
    )
}

export default Hello;