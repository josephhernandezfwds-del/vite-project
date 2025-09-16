import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postData } from '../services/fetch'
const Registro = () => {
    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')
    const [contraseña, setContraseña] = useState('')
    const navigate = useNavigate();

    async function registrarUsuario() {
        const nuevoUsuario = {
            nombre,
            correo,
            contraseña
        }
        // Aquí puedes hacer la llamada a la API para registrar al usuario
        await postData("usuarios", nuevoUsuario)
        navigate("/")
    }
  return (
    <div>
      <h1>Registro</h1>
      <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
      <input type="email" placeholder="Correo" onChange={(e) => setCorreo(e.target.value)} />
      <input type="password" placeholder="Contraseña" onChange={(e) => setContraseña(e.target.value)} />
      <button onClick={registrarUsuario}>Registrar</button>
    </div>
  )
}

export default Registro
