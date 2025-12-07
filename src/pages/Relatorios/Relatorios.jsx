import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Relatorios.module.scss";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function Relatorios() {
  const [inbound, setInbound] = useState([]);
  const [inventario, setInventario] = useState([]);
  const [expedicao, setExpedicao] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_INBOUND = "http://localhost:3001/inbound";
  const API_INVENTARIO = "http://localhost:3001/inventario";
  const API_EXPEDICAO = "http://localhost:3001/expedicao";

  const carregar = async () => {
    try {
      const [resInbound, resInventario, resExpedicao] = await Promise.all([
        axios.get(API_INBOUND),
        axios.get(API_INVENTARIO),
        axios.get(API_EXPEDICAO),
      ]);

      setInbound(resInbound.data);
      setInventario(resInventario.data);
      setExpedicao(resExpedicao.data);
    } catch (err) {
      console.error("Erro ao carregar relatórios:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const exportarExcel = () => {
    const workbook = XLSX.utils.book_new();

    const inboundSheetData = inbound.map((i) => ({
      Código: i.codigo,
      Transportadora: i.transportadora,
      Status: i.status,
      Data: i.dataEntrada,
    }));
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(inboundSheetData),
      "Inbound"
    );

    const inventarioSheetData = inventario.map((i) => ({
      Código: i.codigo,
      Descrição: i.descricao,
      Quantidade: i.quantidade,
      Responsável: i.responsavel,
      "Data Entrada": i.dataEntrada,
    }));
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(inventarioSheetData),
      "Inventário"
    );
    const expedicaoSheetData = expedicao.map((e) => ({
      Código: e.codigo,
      Destino: e.destino,
      Status: e.status,
      Usuário: e.usuario || "-",
      Data: e.data,
      "Finalizado em": e.dataFinalizacao || "-",
    }));

    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(expedicaoSheetData),
      "Expedição"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "relatorio_logistica.xlsx");
  };

  return (
    <div className={styles.container}>
      <h1>Relatórios</h1>

      <button className={styles.exportButton} onClick={exportarExcel}>
        📥 Exportar Excel
      </button>

      {loading && <p>Carregando relatórios...</p>}

      <div className={styles.box}>
        <h2>📦 Inbound</h2>
        {inbound.length === 0 ? (
          <p className={styles.empty}>Nenhum registro encontrado.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Transportadora</th>
                <th>Status</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {inbound.map((item) => (
                <tr key={item.id}>
                  <td>{item.codigo}</td>
                  <td>{item.transportadora}</td>
                  <td>{item.status}</td>
                  <td>{item.dataEntrada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className={styles.box}>
        <h2>📁 Inventário</h2>
        {inventario.length === 0 ? (
          <p className={styles.empty}>Nenhum item encontrado.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Descrição</th>
                <th>Quantidade</th>
                <th>Responsável</th>
                <th>Data Entrada</th>
              </tr>
            </thead>
            <tbody>
              {inventario.map((item) => (
                <tr key={item.id}>
                  <td>{item.codigo}</td>
                  <td>{item.descricao}</td>
                  <td>{item.quantidade}</td>
                  <td>{item.responsavel}</td>
                  <td>{item.dataEntrada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className={styles.box}>
        <h2>🚚 Outbound / Expedição</h2>
        {expedicao.length === 0 ? (
          <p className={styles.empty}>Nenhum registro encontrado.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Destino</th>
                <th>Status</th>
                <th>Usuário</th>
                <th>Data</th>
                <th>Finalizado em</th>
              </tr>
            </thead>

            <tbody>
              {expedicao.map((item) => (
                <tr key={item.id}>
                  <td>{item.codigo}</td>
                  <td>{item.destino}</td>
                  <td>{item.status}</td>
                  <td>{item.usuario || "-"}</td>
                  <td>{item.data}</td>
                  <td>{item.dataFinalizacao || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
