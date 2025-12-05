import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import styles from "./Inventario.module.scss";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";

export default function Inventario() {
  const [itens, setItens] = useState([]);
  const [filtroTexto, setFiltroTexto] = useState("");
  const [filtroData, setFiltroData] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [itemSelecionado, setItemSelecionado] = useState(null);

  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const carregarInventario = async () => {
    try {
      const res = await axios.get("http://localhost:3001/inventario");
      setItens(res.data);
    } catch (err) {
      console.error("Erro ao carregar inventário:", err);
    }
  };

  useEffect(() => {
    carregarInventario();
  }, []);

  const abrirModalSolicitacao = (item) => {
    setItemSelecionado(item);
    setModalOpen(true);
  };

  const solicitarExpedicao = async () => {
    setLoading(true);
    try {
      await axios.post("http://localhost:3001/expedicao", {
        id: itemSelecionado.id,
        codigo: itemSelecionado.codigo,
        descricao: itemSelecionado.descricao,
        quantidade: itemSelecionado.quantidade,
        responsavel: itemSelecionado.responsavel || "Usuário Genérico",
        status: "Em separação",
        data_solicitacao: new Date().toISOString().split("T")[0],
        origem: "Inventário",
      });

      setMensagem(`Item ${itemSelecionado.codigo} enviado para expedição!`);
      setModalOpen(false);
      setItemSelecionado(null);
      carregarInventario();

      setTimeout(() => setMensagem(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Erro ao solicitar item para expedição.");
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroTexto = useCallback((e) => {
    setFiltroTexto(e.target.value);
  }, []);

  const itensFiltrados = itens.filter((item) => {
    const texto = `${item.codigo} ${item.descricao} ${item.responsavel}`
      .toLowerCase()
      .includes(filtroTexto.toLowerCase());

    const dataOK = filtroData === "" ? true : item.dataEntrada === filtroData;

    return texto && dataOK;
  });

  return (
    <div className={styles.container}>
      <h2>Inventário</h2>

      {mensagem && <div className={styles.msgSucesso}>{mensagem}</div>}

      <div className={styles.filtros}>
        <input
          type="text"
          className={styles.inputPesquisa}
          placeholder="Pesquisar por código, descrição ou responsável..."
          value={filtroTexto}
          onChange={handleFiltroTexto}
        />

        <input
          type="date"
          className={styles.inputData}
          value={filtroData}
          onChange={(e) => setFiltroData(e.target.value)}
        />
      </div>

      {loading && <p>Processando solicitação...</p>}

      {/* TELA VAZIA */}
      {itensFiltrados.length === 0 ? (
        <div className={styles.emptyWrapper}>
          <div className={styles.emptyIcon}>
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

          <p className={styles.emptyText}>Nenhum item encontrado</p>
        </div>
      ) : (
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th>Código</th>
              <th>Descrição</th>
              <th>Quantidade</th>
              <th>Responsável</th>
              <th>Data de Entrada</th>
              <th>Origem</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {itensFiltrados.map((item) => (
              <tr key={item.id}>
                <td>{item.codigo}</td>
                <td>{item.descricao}</td>
                <td>{item.quantidade}</td>
                <td>{item.responsavel}</td>
                <td>{item.dataEntrada}</td>
                <td>{item.origem}</td>

                <td>
                  <button
                    className={styles.btnSolicitar}
                    onClick={() => abrirModalSolicitacao(item)}
                  >
                    Expedir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmModal
        visible={modalOpen}
        onCancel={() => setModalOpen(false)}
        onConfirm={solicitarExpedicao}
        message={
          itemSelecionado
            ? `Deseja solicitar o item ${itemSelecionado.codigo} para expedição?`
            : ""
        }
      />
    </div>
  );
}
