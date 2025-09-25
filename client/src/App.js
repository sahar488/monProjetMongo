import './App.css';
import AddContact from './Components/AddContact';
import ContactsList from './Components/ContactsList';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<ContactsList/>}/>
        <Route path='/add' element={<AddContact/>} />
      </Routes>
    </div>
  );
}

export default App;
