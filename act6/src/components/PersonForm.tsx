import { useState } from "react";
import type { Person } from "./PersonFormModel";

interface PersonFormProps {
  addPerson: (person: Omit<Person, 'id'>) => void;
}

function PersonForm({ addPerson }: PersonFormProps) {
  const [formData, setFormData] = useState<Omit<Person, 'id'>>({
    name: "",
    birthday: "",
    gender: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.birthday || !formData.gender) return;
    addPerson(formData);
    setFormData({ name: "", birthday: "", gender: "", address: "" });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="date"
        name="birthday"
        value={formData.birthday}
        onChange={handleChange}
      />
      <select name="gender" value={formData.gender} onChange={handleChange}>
        <option value="">Select Gender</option>
        <option value="Male">♂ Male</option>
        <option value="Female">♀ Female</option>
        <option value="Animal">🐾 Animal</option>
      </select>
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
      />
      <button type="submit">Add Person</button>
    </form>
  );
}

export default PersonForm;
