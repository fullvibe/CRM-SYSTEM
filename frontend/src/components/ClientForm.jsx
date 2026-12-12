import React, { useState } from "react";

export default function ClientForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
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
      setFormData({ name: "", email: "", phone: "" });
    } finally {
      setSubmitting(false);
    }
  }

  const isValid = formData.name.trim() && formData.email.trim();

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form__field">
        <label htmlFor="client-name" className="form__label">
          Имя
        </label>
        <input
          id="client-name"
          className="form__input"
          value={formData.name}
          onChange={handleChange}
          name="name"
          placeholder="Иван Иванов"
          type="text"
          required
          autoFocus
        />
      </div>

      <div className="form__field">
        <label htmlFor="client-email" className="form__label">
          Email
        </label>
        <input
          id="client-email"
          className="form__input"
          value={formData.email}
          onChange={handleChange}
          name="email"
          placeholder="ivan@example.com"
          type="email"
          required
        />
      </div>

      <div className="form__field">
        <label htmlFor="client-phone" className="form__label">
          Телефон
        </label>
        <input
          id="client-phone"
          className="form__input"
          value={formData.phone}
          onChange={handleChange}
          name="phone"
          placeholder="+7 900 000-00-00"
          type="tel"
        />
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
          {submitting ? "Создание…" : "Создать клиента"}
        </button>
      </div>
    </form>
  );
}
