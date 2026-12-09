import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    getUpcomingEvents()
      .then((data) => setUpcoming(data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="ana-sayfa">
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert" className="hata-metni">{error}</p>
      ) : (
        <EventList events={upcoming} emptyText="Henüz etkinlik yok." />
      )}

      <div style={{ marginTop: "20px" }}>
        <Link className="btn-detay" to="/events">
          Tüm etkinlikleri gör
        </Link>
      </div>
    </section>
  );
}