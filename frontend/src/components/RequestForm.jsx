import React, { useState } from "react";

export default function RequestForm({ onSubmit, clients, onCancel }) {
  const [formData, setFormData] = useState({ title: "", client_id: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ title: "", client_id: "" });
    } finally {
      setSubmitting(false);
    }
  }

  const isValid = formData.title.trim() && formData.client_id;

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form__field">
        <label htmlFor="request-title" className="form__label">
          Тема заявки
        </label>
        <input
          id="request-title"
          className="form__input"
          value={formData.title}
          onChange={handleChange}
          name="title"
          placeholder="Например: Консультация по тарифу"
          type="text"
          required
          autoFocus
        />
      </div>

      <div className="form__field">
        <label htmlFor="request-client" className="form__label">
          Клиент
        </label>
        <select
          id="request-client"
          className="form__input form__select"
          name="client_id"
          value={formData.client_id}
          onChange={handleChange}
          required
        >
          <option value="">Выберите клиента</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form__actions">
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Отмена
          </button>
        )}
        <button
          type="submit"
          className="btn btn--primary"
          disabled={!isValid || submitting}
        >
          {submitting ? "Создание…" : "Создать заявку"}
        </button>
      </div>
    </form>
  );
}
