import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/format-date";
import { getApiErrorMessage } from "../api/client";

export default function AdminPage() {
  const { events, loading, error, fetchEvents, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    }
  }

  return (
    <section className="yonetim-sayfasi">
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>

      <div style={{ marginBottom: "20px" }}>
        <Link to="/admin/new" className="buton btn-yeni">
          + Yeni etkinlik
        </Link>
      </div>
{actionError && (
  <p role="alert" className="hata-metni" style={{ marginBottom: "15px" }}>
    {actionError}
  </p>
)}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert" className="hata-metni">{error}</p>
      ) : events.length === 0 ? (
        <p>Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && user._id === event.owner);
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td className="islem-ler" data-baslik="İşlemler">
                    {isOwner ? (
                      <div style={{ display: "flex", gap: "8px" }}>
                        <Link
                          to={`/admin/${event._id}/edit`}
                          className="buton btn-duzenle"
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton buton-sil"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </div>
                    ) : (
                      <span>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}