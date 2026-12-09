import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../types/campus-event";
import { getApiErrorMessage } from "../api/client";
import EventForm from "../components/forms/EventForm";

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(data: EventFormData) {
    setError("");
    setSubmitting(true);
    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="form-sayfasi">
      <h2 className="bolum-baslik">Yeni Etkinlik Ekle</h2>

      {error && (
        <p role="alert" className="hata-metni" style={{ marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <EventForm
        submitText="Kaydet"
        isSubmitting={submitting}
        onSubmit={handleCreate}
      />
    </section>
  );
}