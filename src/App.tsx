import "./App.css"
import { useState, useEffect } from "react";


function App() {
  
interface Persona {
  nome: string;
  eta: number;
}

const [dati, setDati] = useState<Persona[]>([]);

  useEffect(() => {
    fetch("/dati.json")        // percorso relativo al public/
      .then((response) => response.json()) // converte in oggetto JS
      .then((information: Persona[]) => setDati(information)) //inserisce dati nell'array dello stato
      .catch((err) => console.error("Errore fetch:", err));
  }, []);

  return (
    <div>
      <h1>Dati dal JSON</h1>
      <ul>
        {dati.map((item, index) => (
          <li key={index}>
            {item.nome} - {item.eta} anni
                
                {/*{Object.entries(item).map(([chiave, valore]) => (
                  <span key={chiave}>
                    {chiave}: {(valore as string|number).toString()}{" "}
                  </span>
                ))}*/}
                
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
