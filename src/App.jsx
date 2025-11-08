import Create from './components/Create'
import Read from './components/Read'
const App = () => {

  return (
    <div className="flex gap-10 w-screen h-screen bg-[#202020] p-15 text-white">
      <Create />
      <Read />
    </div>
  )
}

export default App
