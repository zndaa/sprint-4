import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventDetail from "../components/events/EventDetail";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    getEventById(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  if (error || !event) {
    return <p role="alert" className="hata-metni">{error || "Kayıt bulunamadı."}</p>;
  }

  return (
    <div>
      <EventDetail event={event} />
    </div>
  );
}