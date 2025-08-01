import Login from './Login'
import { BrowserRouter, Route, Routes } from 'react-router';
import Garage from './Garage';
import NoPage from './NoPage';
import Counter from './Counter';
import TutorialsListComponent from './tutorials-list.component';
import AddTutorial from './AddTutorial';
import Tutorial from './Tutorial';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route index element={<Login />} />
        <Route path='/login' element={<Login />} />   
        <Route path="/garage" element={<Garage/>}/>
       
        <Route path="/counter" element={<Counter/>}/>
         <Route path="/tutorials" element={<TutorialsListComponent/>}/>
         <Route path="/tutorials/:id" element={<Tutorial/>} />
         <Route path="/addTutorials" element={<AddTutorial/>}/>

        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;