import { useState, useEffect } from "react";
export default function Cursos () {
    const [cursos, setCursos] = useState([])

    useEffect( () => {
        const buscarCursos = async () => {
            const resposta = await fetch('http://localhost:3000/cursos')
            const data = await resposta.json()
            setCursos(data)

            console.log(data);
        }

        buscarCursos()
    }, [])

    return (
        <div>
            <h1>Cursos online</h1>
            <p>Lista de cursos</p>
            <hr/>
            
            <button onClick>Cadastrar novo curso</button> 

            <ul>  

            {cursos.map( (curso) => (
                <li>
                Item: {curso.item} - Preço: {curso.preco}
                </li>
            ))}
            </ul>
        </div>
    )
    
}
