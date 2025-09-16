import { useState } from "react";
import { getUsuarios, postData } from "../services/fetch.js";
import { useNavigate } from "react-router-dom";
import CrearCuenta from "../pages/CrearCuenta.jsx";
import "../pages/Inicion.jsx"

function CrearRegistroP() {
    const [nombre, setNombre] = useState('')
    const [clave, setClave] = useState('')
    const navigate = useNavigate();
    
    async function validarUsuario() {
        const usuarios = await getUsuarios()

        const usuarioValido = usuarios.find((usuario)=> usuario.nombre === nombre && usuario.contraseña === clave)

       if (usuarioValido) {
      alert("✅ Inicio de sesión correcto");
      navigate("/inicio");
    } else {
      alert("❌ Inicio fallido, revisa tus credenciales");
    } 
    }

    return (
        <div className='inicio de sesion'>
            <h1 className='inicio de sesion'>inicio de sesion</h1>
            <input  className='inputRegistroPacientes'   type="text" placeholder='usuario' onChange={(e) => setNombre(e.target.value)} />
            <input  className='inputRegistroPacientes'  type="password" placeholder='clave' onChange={(e) => setClave(e.target.value)} />
            <button
            onClick={validarUsuario}
            className='buttonRegistroPacientes'
            >Login</button>

            <button onClick={() => navigate("/registro")}>Ir a crear cuenta</button>
        </div>
    )
}



export default CrearRegistroP


