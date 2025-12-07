import React, { useEffect, useRef } from "react";
import styles from "./ConfirmModal.module.scss";

export default function ConfirmModal({
  visible,
  onConfirm,
  onCancel,
  message,
}) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (visible) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [visible]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onCancel();
    }
    if (visible) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [visible, onCancel]);

  useEffect(() => {
    if (visible && modalRef.current) {
      const btn = modalRef.current.querySelector("button");
      if (btn) btn.focus();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div
        className={styles.modal}
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
      >
        <p>{message}</p>

        <div className={styles.buttons}>
          <button className={styles.confirm} onClick={onConfirm}>
            Confirmar
          </button>

          <button className={styles.cancel} onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
