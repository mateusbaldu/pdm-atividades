import './styles.css'

const App = () => {
  return (
    <div className='div-style'>
      <label htmlFor='nome' className='nome-label'>Nome:</label>
      <input type='text' id='nome' className='nome-input' />
      <button className='button'>Enviar</button>
    </div>
  )
}

export default App