import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Expedicao.module.scss";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";

export default function Expedicao() {
  const [lista, setLista] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [itemSelecionado, setItemSelecionado] = useState(null);

  const API = "http://localhost:3001/expedicao";

  useEffect(() => {
    carregar();

    const interval = setInterval(() => carregar(), 3000);
    return () => clearInterval(interval);
  }, []);

  const carregar = async () => {
    const res = await axios.get(API);
    setLista(res.data);
  };

  const remover = async (id) => {
    if (!window.confirm("Deseja remover?")) return;
    await axios.delete(`${API}/${id}`);
    carregar();
  };

  const iniciarSeparacao = async (item, usuario) => {
    try {
      await axios.put(`${API}/${item.id}`, {
        ...item,
        status: "Separando",
        usuario: usuario,
      });
      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao iniciar separação!");
    }
  };

  const abrirModalFinalizar = (item) => {
    setItemSelecionado(item);
    setModalOpen(true);
  };

  const getDataHoraLocal = () => {
    const agora = new Date();
    const yyyy = agora.getFullYear();
    const mm = String(agora.getMonth() + 1).padStart(2, "0");
    const dd = String(agora.getDate()).padStart(2, "0");

    const hh = String(agora.getHours()).padStart(2, "0");
    const min = String(agora.getMinutes()).padStart(2, "0");
    const ss = String(agora.getSeconds()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
  };

  const finalizarItem = async () => {
    const dataHoraAtual = getDataHoraLocal();

    try {
      await axios.put(`${API}/${itemSelecionado.id}`, {
        ...itemSelecionado,
        status: "Finalizado",
        dataFinalizacao: dataHoraAtual,
      });

      setModalOpen(false);
      setItemSelecionado(null);

      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao finalizar item!");
    }
  };

  return (
    <div className={styles.expedicaoPage}>
      <h1>Outbound</h1>

      {lista.length === 0 ? (
        <div className={styles.semRegistrosWrapper}>
          <div className={styles.iconeVazio}>
            <svg
              width="130"
              height="130"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <p className={styles.semRegistros}>Nenhum registro encontrado.</p>
        </div>
      ) : (
        <table className={styles.expedicaoTabela}>
          <thead>
            <tr>
              <th>Código</th>
              <th>Destino</th>
              <th>Rota</th>
              <th>Usuário</th>
              <th>Status</th>
              <th>Data</th>
              <th>Finalizado em</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {lista.map((item) => (
              <tr key={item.id}>
                <td>{item.codigo}</td>
                <td>{item.destino}</td>
                <td>{item.rota || "-"}</td>
                <td>{item.usuario || "-"}</td>
                <td>{item.status}</td>
                <td>{item.data}</td>
                <td>{item.dataFinalizacao || "-"}</td>

                <td>
                  {item.status !== "Finalizado" &&
                    item.status !== "Separando" && (
                      <select
                        onChange={(e) => iniciarSeparacao(item, e.target.value)}
                        defaultValue=""
                      >
                        <option value="">Iniciar separação</option>
                        <option value="João">João</option>
                        <option value="Pedro">Pedro</option>
                        <option value="Maria">Maria</option>
                      </select>
                    )}

                  {item.status !== "Finalizado" && (
                    <button
                      className={styles.btnFinish}
                      onClick={() => abrirModalFinalizar(item)}
                    >
                      Finalizar
                    </button>
                  )}

                  <button
                    className={styles.btnDel}
                    onClick={() => remover(item.id)}
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmModal
        visible={modalOpen}
        onConfirm={finalizarItem}
        onCancel={() => setModalOpen(false)}
        message={`Tem certeza que deseja finalizar o item ${itemSelecionado?.codigo}?`}
      />
    </div>
  );
}
