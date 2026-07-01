import { useState, useEffect } from 'react'
import './App.css'
import Login from './paginas/Login'
import Cadastro from './paginas/Cadastro'
import Cursos from './paginas/Cursos'
import Usuarios from './paginas/Usuarios'
function App() {
const [tela, setTela] = useState('login')
const renderizarTela = () => {
if (tela === 'login') {
return <Login navegar={trocarTela} />
} else if (tela === 'cadastro') {
return <Cadastro navegar={trocarTela}/>
} else if (tela === 'usuarios') {
return <Usuarios navegar={trocarTela}/>
} else if (tela === 'cursos') {
return <Cursos/>
}
}
const trocarTela = (pagina) => {
setTela(pagina)
}
return (
<>
<h1>Plataforma de cursos online</h1>
<button onClick={ () => trocarTela('login') }>login</button>
<button onClick={ () => trocarTela('cadastro') }>cadastro</button>
<button onClick={ () => trocarTela('cursos') }>Cursos Online</button>
<button onClick={ () => trocarTela('usuarios') }>Usuarios</button>
<hr />
{renderizarTela()}
</>
)
}
export default App