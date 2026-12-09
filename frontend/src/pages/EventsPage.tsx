import { useEffect, useState } from "react";
import { useEvents } from "../context/EventsContext";
import type { Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const ALL_CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export default function EventsPage() {
  const { events, loading, error, fetchEvents } = useEvents();
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    void fetchEvents({ search: searchText, category });
  }, [searchText, category, fetchEvents]);

  return (
    <section className="etkinlikler-sayfasi">
      <h2 className="bolum-baslik">Tüm Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={category}
        onCategoryChange={setCategory}
        categories={ALL_CATEGORIES}
      />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert" className="hata-metni">{error}</p>
      ) : (
        <>
          <p style={{ fontSize: "14px", margin: "10px 0" }}>
            {events.length} etkinlik listeleniyor.
          </p>
          <EventList
  events={events}
  emptyText={
    searchText || category
      ? "Aramanıza uygun etkinlik bulunamadı."
      : "Henüz etkinlik yok."
  }
/>
        </>
      )}
    </section>
  );
}