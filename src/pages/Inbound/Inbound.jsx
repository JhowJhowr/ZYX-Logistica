import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Inbound.module.scss";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal.jsx";

export default function Inbound() {
  const [inbound, setInbound] = useState([]);
  const [search, setSearch] = useState("");

  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [filtroData, setFiltroData] = useState("");

  const [form, setForm] = useState({
    codigo: "",
    descricao: "",
    transportadora: "",
    nf: "",
    quantidade: "",
    responsavel: "",
    status: "Em conferência",
  });

  const [editing, setEditing] = useState(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [itemToFinalize, setItemToFinalize] = useState(null);

  useEffect(() => {
    loadInbound();
  }, []);

  const loadInbound = async () => {
    const res = await axios.get("http://localhost:3001/inbound");
    setInbound(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing) {
      await axios.put(`http://localhost:3001/inbound/${editing}`, form);
      setEditing(null);
    } else {
      await axios.post("http://localhost:3001/inbound", {
        ...form,
        data: new Date().toISOString().split("T")[0],
      });
    }

    if (form.status === "Finalizado") {
      await axios.post("http://localhost:3001/inventario", {
        ...form,
        origem: "Inbound",
        dataEntrada: new Date().toISOString().split("T")[0],
      });
    }

    setForm({
      codigo: "",
      descricao: "",
      transportadora: "",
      nf: "",
      quantidade: "",
      responsavel: "",
      status: "Em conferência",
    });

    loadInbound();
  };

  // handleEdit continua normal, permite editar qualquer item não Finalizado
  const handleEdit = (item) => {
    if (item.status === "Finalizado") return; // só impede editar itens Finalizados
    setEditing(item.id);
    setForm(item);
  };

  const handleFinalizeClick = (item) => {
    setItemToFinalize(item);
    setModalVisible(true);
  };

  const handleConfirm = async () => {
    if (!itemToFinalize) return;

    await axios.put(`http://localhost:3001/inbound/${itemToFinalize.id}`, {
      ...itemToFinalize,
      status: "Finalizado",
    });

    await axios.post("http://localhost:3001/inventario", {
      ...itemToFinalize,
      status: "Finalizado",
      origem: "Inbound",
      dataEntrada: new Date().toISOString().split("T")[0],
    });

    setModalVisible(false);
    setItemToFinalize(null);
    loadInbound();
  };

  const handleCancel = () => {
    setModalVisible(false);
    setItemToFinalize(null);
  };

  const filtered = inbound
    .filter((item) =>
      JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      filtroStatus === "Todos" ? true : item.status === filtroStatus
    )
    .filter((item) => (filtroData === "" ? true : item.data === filtroData));

  return (
    <div className={styles.container}>
      {/* Cabeçalho */}
      <div className={styles.header}>
        <h2>Inbound ― Recebimento de Cargas</h2>

        <input
          type="text"
          className={styles.search}
          placeholder="Pesquisar por código, descrição, transportadora..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filtros */}
      <div className={styles.filters}>
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
        >
          <option value="Todos">Todos os Status</option>
          <option value="Em conferência">Em conferência</option>
          <option value="Recebido parcialmente">Recebido parcialmente</option>
          <option value="Divergência">Divergência</option>
          <option value="Finalizado">Finalizado</option>
        </select>

        <input
          type="date"
          value={filtroData}
          onChange={(e) => setFiltroData(e.target.value)}
        />
      </div>

      {/* Formulário */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <input
            name="codigo"
            placeholder="Código"
            value={form.codigo}
            onChange={handleChange}
            required
          />

          <input
            name="descricao"
            placeholder="Descrição"
            value={form.descricao}
            onChange={handleChange}
            required
          />

          <select
            name="transportadora"
            value={form.transportadora}
            onChange={handleChange}
            required
          >
            <option value="">Transportadora</option>
            <option value="Correios">Correios</option>
            <option value="Jadlog">Jadlog</option>
            <option value="Jamef">Jamef</option>
            <option value="Braspress">Braspress</option>
            <option value="Loggi">Loggi</option>
          </select>

          <input
            name="nf"
            placeholder="Nota Fiscal"
            value={form.nf}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantidade"
            placeholder="Quantidade"
            value={form.quantidade}
            onChange={handleChange}
            required
          />

          <select
            name="responsavel"
            value={form.responsavel}
            onChange={handleChange}
            required
          >
            <option value="">Responsável</option>
            <option value="João">João</option>
            <option value="Pedro">Pedro</option>
            <option value="Maria">Maria</option>
          </select>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
          >
            <option>Em conferência</option>
            <option>Recebido parcialmente</option>
            <option>Divergência</option>
            <option>Finalizado</option>
          </select>
        </div>

        <button className={styles.btnSave}>
          {editing ? "Salvar Alterações" : "Cadastrar Inbound"}
        </button>
      </form>

      {/* Lista ou vazio */}
      {filtered.length === 0 ? (
        <div className={styles.emptyWrapper}>
          <div className={styles.emptyIcon}>
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M3 7l9-4 9 4M4 8h16v10H4z" />
            </svg>
          </div>
          <p className={styles.emptyText}>Nenhum registro encontrado</p>
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Código</th>
              <th>Descrição</th>
              <th>Transportadora</th>
              <th>NF</th>
              <th>Qtd</th>
              <th>Responsável</th>
              <th>Status</th>
              <th className={styles.center}>Ações</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>{item.codigo}</td>
                <td>{item.descricao}</td>
                <td>{item.transportadora}</td>
                <td>{item.nf}</td>
                <td>{item.quantidade}</td>
                <td>{item.responsavel}</td>

                <td>
                  <span
                    className={`${styles.status} ${
                      styles[item.status.replace(" ", "_").toLowerCase()]
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className={styles.center}>
                  {/* Botões só aparecem se o item não for Finalizado nem Divergência */}
                  {item.status !== "Finalizado" &&
                    item.status !== "Divergência" && (
                      <button
                        className={styles.btnEdit}
                        onClick={() => handleEdit(item)}
                      >
                        Editar
                      </button>
                    )}

                  {item.status !== "Finalizado" &&
                    item.status !== "Divergência" && (
                      <button
                        className={styles.btnFinish}
                        onClick={() => handleFinalizeClick(item)}
                      >
                        Finalizar
                      </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmModal
        visible={modalVisible}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        message="Tem certeza que deseja finalizar este item?"
      />
    </div>
  );
}
