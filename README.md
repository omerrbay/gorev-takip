# Görev Takip

React + TypeScript + Tailwind CSS ile yapılmış bir görev (TODO) yönetim uygulaması.
Veriler tarayıcıda **LocalStorage** içinde saklanır, sayfa yenilense de kaybolmaz.

![Ekran görüntüsü](screenshots/ekran-goruntusu.jpg)

## Özellikler

| İşlem | Açıklama |
|---|---|
| **Ekle** | Başlık, açıklama ve öncelik (Düşük / Orta / Yüksek) ile yeni görev ekleme |
| **Listele** | Görevleri listeleme, Hepsi / Aktif / Tamamlanan filtresi ve arama |
| **Güncelle** | Görevi düzenleme (başlık, açıklama, öncelik) ve tamamlandı olarak işaretleme |
| **Sil** | Onaylı tek görev silme ve tamamlananları toplu temizleme |

Ayrıca ilerleme çubuğu, öncelik rozetleri ve mobil uyumlu tasarım vardır.

## Kullanılan Teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- LocalStorage

## Klasör Yapısı

```
src/
├── components/   # Header, TaskForm, FilterBar, TaskList, TaskItem
├── pages/        # HomePage
├── interfaces/   # Task, TaskInput, Priority, Filter tipleri
├── hooks/        # useTasks (ekle/güncelle/sil + LocalStorage)
├── App.tsx
└── main.tsx
```

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

## Yayına Alma (Netlify)

```bash
npm run build
```

Netlify ayarları: **Build command:** `npm run build` · **Publish directory:** `dist`
(Bu ayarlar `netlify.toml` dosyasında hazır.)

## Canlı Demo

🔗 https://gorev-takip-omerrbay.netlify.app
