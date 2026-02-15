import './App.css';
import ClickCount from './Component/ClickCounter';
import Amelioration from './Component/Amelioration';
import { useEffect, useState } from 'react';
import data from './Data.json';
import Statique from './Component/Statique';

function App(props) {
  const [cookies, setCookies] = useState(props.count);
  const [amelioration, setAmelioration] = useState(data);
  const [productionAuto, setProductionAuto] = useState(0);

  useEffect(() => {
    setInterval(setProductionAuto(productionAuto + 1), 100);
    return () => clearInterval();
  })

  useEffect(() => {
    const savedCookies = localStorage.getItem("cookies");
    const savedAmelioration = localStorage.getItem("ameliorations");

    if (savedCookies !== null) {
      setCookies(Number(savedCookies));
    }

    if (savedAmelioration !== null) {
      setAmelioration(JSON.parse(savedAmelioration));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cookie", cookies);
    localStorage.setItem("amélioration", amelioration);
  }, [cookies, amelioration])

  

  return (
    <div className="App">
      <ClickCount/>
      {amelioration.map( (ameliorations, index) =>( 
      <Amelioration
        key = {index}
        nom = {ameliorations.nom} 
        cout = {ameliorations.cout}
        bonus = {ameliorations.bonus}
        image = {ameliorations.image}/>
      ))}
      <Statique />
      
    </div>
  );
}

export default App;
