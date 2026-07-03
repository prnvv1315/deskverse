import React from "react";
import { CheckCircle, Info, AlertTriangle } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Toast.css";

export default function Toast() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container-tray">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-card ${toast.type}`}>
          {toast.type === "success" && (
            <CheckCircle className="toast-icon success" size={18} />
          )}
          {toast.type === "info" && (
            <Info className="toast-icon info" size={18} />
          )}
          {toast.type === "error" && (
            <AlertTriangle className="toast-icon error" size={18} />
          )}
          <span className="toast-message-text">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
