import React, { useEffect, useState, useCallback } from "react";
import ClientForm from "../components/ClientForm";
import RequestForm from "../components/RequestForm";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import SkeletonList from "../components/SceletonList";

const API = "http://localhost:3001";

const statusLabels = {
  new: "Новая",
  in_progress: "В работе",
  done: "Завершена",
};

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Home() {
  const [clients, setClients] = useState([]);
  const [requests, setRequests] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [requestModalOpen, setRequestModalOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");
      await Promise.all([getClients(), getRequests()]);
    } catch {
      setErrorMessage(
        "Не удалось загрузить данные. Проверьте соединение с сервером."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function getClients() {
    const response = await fetch(`${API}/clients`);
    if (!response.ok) throw new Error("Ошибка загрузки клиентов");
    setClients(await response.json());
  }

  async function getRequests() {
    const response = await fetch(`${API}/requests`);
    if (!response.ok) throw new Error("Ошибка загрузки заявок");
    setRequests(await response.json());
  }

  async function createClient(client) {
    try {
      const response = await fetch(`${API}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client),
      });
      if (!response.ok) throw new Error("Ошибка создания клиента");
      await getClients();
      closeClientModal();
    } catch (error) {
      console.error(error);
      setErrorMessage("Не удалось создать клиента. Попробуйте ещё раз.");
    }
  }

  async function createRequest(request) {
    try {
      const response = await fetch(`${API}/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: request.title,
          client_id: Number(request.client_id),
        }),
      });
      if (!response.ok) throw new Error("Ошибка создания заявки");
      await getRequests();
      closeRequestModal();
    } catch (error) {
      console.error(error);
      setErrorMessage("Не удалось создать заявку. Попробуйте ещё раз.");
    }
  }

  function closeClientModal() {
    setClientModalOpen(false);
  }
  function closeRequestModal() {
    setRequestModalOpen(false);
  }

  const hasClients = clients.length > 0;
  const hasRequests = requests.length > 0;

  return (
    <div className="page">
      <header className="page__header">
        <div className="page__brand">
          <span className="page__logo" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div>
            <h1 className="page__title">CRM</h1>
            <p className="page__subtitle">Управление клиентами и заявками</p>
          </div>
        </div>

        <button
          className="btn btn--ghost"
          onClick={loadData}
          disabled={loading}
          title="Обновить данные"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={loading ? "spin" : ""}
          >
            <path d="M21 12a9 9 0 1 1-3-6.7" strokeLinecap="round" />
            <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Обновить
        </button>
      </header>

      {errorMessage && (
        <div className="alert alert--error" role="alert">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
          </svg>
          <span>{errorMessage}</span>
          <button
            className="alert__close"
            onClick={() => setErrorMessage("")}
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>
      )}

      <main className="page__grid">
        {/* Клиенты */}
        <section className="card" aria-labelledby="clients-title">
          <div className="card__header">
            <div>
              <h2 id="clients-title" className="card__title">
                Клиенты
              </h2>
              <span className="card__counter">{clients.length}</span>
            </div>
            <button
              className="btn btn--primary"
              onClick={() => setClientModalOpen(true)}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Новый клиент
            </button>
          </div>

          <div className="card__body">
            {loading && !hasClients && <SkeletonList rows={3} />}

            {!loading && !hasClients && (
              <EmptyState
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    width="40"
                    height="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" strokeLinecap="round" />
                  </svg>
                }
                title="Пока нет клиентов"
                text="Добавьте первого клиента, чтобы начать работу"
              />
            )}

            {hasClients && (
              <ul className="list">
                {clients.map((client) => (
                  <li key={client.id} className="list__item">
                    <div className="avatar" aria-hidden="true">
                      {client.name?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div className="list__content">
                      <div className="list__title">{client.name}</div>
                      <div className="list__meta">
                        <span title={client.email}>{client.email || "—"}</span>
                        <span className="list__dot" />
                        <span>{client.phone || "—"}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Заявки */}
        <section className="card" aria-labelledby="requests-title">
          <div className="card__header">
            <div>
              <h2 id="requests-title" className="card__title">
                Заявки
              </h2>
              <span className="card__counter">{requests.length}</span>
            </div>
            <button
              className="btn btn--primary"
              onClick={() => setRequestModalOpen(true)}
              disabled={!hasClients}
              title={
                !hasClients ? "Сначала добавьте клиента" : "Создать заявку"
              }
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Новая заявка
            </button>
          </div>

          <div className="card__body">
            {loading && !hasRequests && <SkeletonList rows={3} />}

            {!loading && !hasRequests && (
              <EmptyState
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    width="40"
                    height="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3h8l4 4v14H4V3h4z" strokeLinejoin="round" />
                    <path d="M8 12h8M8 16h5" strokeLinecap="round" />
                  </svg>
                }
                title="Заявок ещё нет"
                text={
                  hasClients
                    ? "Создайте первую заявку"
                    : "Сначала добавьте клиента"
                }
              />
            )}

            {hasRequests && (
              <ul className="list">
                {requests.map((request) => {
                  const status = (request.status || "new").toLowerCase();
                  return (
                    <li key={request.id} className="list__item list__item--col">
                      <div className="list__row">
                        <div className="list__title">{request.title}</div>
                        <span className={`badge badge--${status}`}>
                          {statusLabels[status] || request.status || "—"}
                        </span>
                      </div>
                      <div className="list__meta">
                        <svg
                          viewBox="0 0 24 24"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="8" r="3.5" />
                          <path
                            d="M5 20a7 7 0 0 1 14 0"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>{request.client_name || "Клиент не указан"}</span>
                        <span className="list__dot" />
                        <span>{formatDate(request.created_at)}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </main>

      <Modal
        isOpen={clientModalOpen}
        onClose={closeClientModal}
        title="Новый клиент"
      >
        <ClientForm onSubmit={createClient} onCancel={closeClientModal} />
      </Modal>

      <Modal
        isOpen={requestModalOpen}
        onClose={closeRequestModal}
        title="Новая заявка"
      >
        <RequestForm
          clients={clients}
          onSubmit={createRequest}
          onCancel={closeRequestModal}
        />
      </Modal>
    </div>
  );
}




