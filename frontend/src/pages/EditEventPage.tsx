import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { apiDateToInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

export default function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>("");
  const [submitError, setSubmitError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!id) {
      setLoadError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError("");
    getEventById(id)
      .then((data) => setEvent(data))
      .catch((err) => setLoadError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  if (loadError || !event) {
    return <p role="alert" className="hata-metni">{loadError || "Kayıt bulunamadı."}</p>;
  }

  if (!user || user._id !== event.owner) {
    return <p role="alert" className="hata-metni">Bu etkinlik size ait değil.</p>;
  }

  const initialFormData: EventFormData = {
    title: event.title,
    category: event.category,
    date: apiDateToInputDate(event.date),
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
    imageUrl: event.imageUrl ?? "",
  };

  async function handleUpdate(data: EventFormData) {
    setSubmitError("");
    setSubmitting(true);
    try {
      await updateEvent(event!._id, data);
      navigate("/admin");
    } catch (err) {
      setSubmitError(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="form-sayfasi">
      <h2 className="bolum-baslik">Etkinlik Düzenle</h2>

      {submitError && (
        <p role="alert" className="hata-metni" style={{ marginBottom: "15px" }}>
          {submitError}
        </p>
      )}

      <EventForm
        initialData={initialFormData}
        submitText="Güncelle"
        isSubmitting={submitting}
        onSubmit={handleUpdate}
      />
    </section>
  );
}