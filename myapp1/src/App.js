import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';
import bootstrapBundle from 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import Headers from './StyleAura/Headers';
import Footer from './StyleAura/Footer';

import Routing from './StyleAura/Routing';
import { createContext, useState } from 'react';

import Requriment from './practice/Requriment';





export const loginData = createContext()
function App() {
// const [login , setLogin] = useState(false)

 
 return (
 <div className="App">
{/* <loginData.Provider value={[login , setLogin]}>

<Headers />
<Routing />
<Footer />
</loginData.Provider>  */}

<Requriment />


   
    

   
    
      
    </div>
  );
}

export default App;
