import React from 'react'
import Button from './Button'
import Header from './Header'
const Contato = React.lazy(() => import('./Contato'))

function App() {
  const [ativo, setAtivo] = React.useState(false)
  return (
    <>
      {/* <Button width={'300'}>Clique aqui</Button> */}
      <Header />
      {ativo && (
        <React.Suspense fallback={<div>Carregando...</div>}>
          <Contato />
        </React.Suspense>
      )}
      <button onClick={() => setAtivo(true)}>Ativar</button>
    </>
  )
}

export default App
