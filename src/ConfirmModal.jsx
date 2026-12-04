export function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
    if (!open) return null;

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
            }}
        >
            <div
                style={{
                    backgroundColor: "#fff",
                    padding: "20px",
                    borderRadius: "8px",
                    maxWidth: "380px",
                    width: "90%",
                }}
            >
                <h4>{title || "Confirmar acción"}</h4>
                <p>{message || "¿Seguro que querés eliminar este producto?"}</p>
                <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                    <button type="button" onClick={onCancel} style={{ padding: "8px 14px" }}>
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        style={{
                            padding: "8px 14px",
                            backgroundColor: "#dc3545",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                        }}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    );
}