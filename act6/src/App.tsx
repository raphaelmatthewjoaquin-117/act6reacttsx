import { useState } from "react";
import PersonForm from "./components/PersonForm";
import PersonList from "./components/PersonList";
import type { Person } from "./components/PersonFormModel";
import "./App.css";

function App() {
  const [people, setPeople] = useState<Person[]>([]);

  const addPerson = (person: Omit<Person, 'id'>) => {
    setPeople([...people, { ...person, id: Date.now() }]);
  };

  const updatePerson = (id: number, updatedPerson: Person) => {
    setPeople(people.map((p) => (p.id === id ? updatedPerson : p)));
  };

  const deletePerson = (id: number) => {
    setPeople(people.filter((p) => p.id !== id));
  };

  return (
    <div className="app-container">
      <div className="content">          
        <div className="form">
          <h1>PUT INFOR HERE</h1>
          <PersonForm addPerson={addPerson} />
        </div>

        <div className = "list">
          <h1>PEOPLE LIST</h1>
          <div className = "liststuff">
          <PersonList
            people={people}
            updatePerson={updatePerson}
            deletePerson={deletePerson}
          />
          </div>
        </div> 
      </div>
    </div>
  );
}

export default App;
