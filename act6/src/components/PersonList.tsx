import { useState } from "react";
import type { Person } from "./PersonFormModel";

interface PersonListProps {
  people: Person[];
  updatePerson: (id: number, updatedPerson: Person) => void;
  deletePerson: (id: number) => void;
}

function PersonList({ people, updatePerson, deletePerson }: PersonListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Person | null>(null);

  const startEdit = (person: Person) => {
    setEditingId(person.id);
    setEditData(person);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (editData) {
      setEditData({ ...editData, [e.target.name]: e.target.value });
    }
  };

  const saveEdit = () => {
    if (editingId !== null && editData) {
      updatePerson(editingId, editData);
      setEditingId(null);
      setEditData(null);
    }
  };

  return (
    <div className="list-container">
      {people.map((person) => (
        <div
          key={person.id}
          className={`card ${person.gender === "Male" ? "male" : person.gender === "Female" ? "female" : "other"}`}
        >
          {editingId === person.id && editData ? (
            <>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
              />
              <input
                type="date"
                name="birthday"
                value={editData.birthday}
                onChange={handleChange}
              />
              <select
                name="gender"
                value={editData.gender}
                onChange={handleChange}
              >
                <option value="Male">♂ Male</option>
                <option value="Female">♀ Female</option>
                <option value="Other">⚧ Other</option>
              </select>
              <input
                type="text"
                name="address"
                value={editData.address}
                onChange={handleChange}
              />
              <button onClick={saveEdit}>Save</button>
              <button onClick={() => { setEditingId(null); setEditData(null); }}>Cancel</button>
            </>
          ) : (
            <>
              <h3>{person.name}</h3>
              <p>🎂 {person.birthday}</p>
              <p>⚧ {person.gender}</p>
              <p>🏠 {person.address}</p>
              <button onClick={() => startEdit(person)}>Edit</button>
              <button onClick={() => deletePerson(person.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default PersonList;
