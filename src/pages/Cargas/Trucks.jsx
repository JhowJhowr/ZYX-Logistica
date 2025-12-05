import React, { useEffect, useState } from "react";
import { trucksAPI } from "../../api";

import FormInput from "../../components/FormInput/FormInput";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import Table from "../../components/Table/Table";

export default function Trucks() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ plate: "", driver: "" });
  const [editingId, setEditingId] = useState(null);

  async function loadData() {
    const data = await trucksAPI.list();
    setItems(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      await trucksAPI.update(editingId, form);
    } else {
      await trucksAPI.create(form);
    }

    setForm({ plate: "", driver: "" });
    setEditingId(null);
    loadData();
  }

  return (
    <div>
      <h1>Entrada de Caminhões</h1>

      <form onSubmit={handleSubmit}>
        <FormInput
          label="Placa"
          name="plate"
          value={form.plate}
          onChange={handleChange}
        />

        <FormInput
          label="Motorista"
          name="driver"
          value={form.driver}
          onChange={handleChange}
        />

        <PrimaryButton>{editingId ? "Salvar" : "Registrar"}</PrimaryButton>
      </form>

      <Table
        columns={["id", "plate", "driver"]}
        data={items}
        onEdit={(item) => {
          setEditingId(item.id);
          setForm({ plate: item.plate, driver: item.driver });
        }}
        onDelete={async (id) => {
          await trucksAPI.del(id);
          loadData();
        }}
      />
    </div>
  );
}
