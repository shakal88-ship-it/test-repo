# Access Harmony - Landing Page

Profesjonalna landing page dla usługi wellness Access Bars i Access Facelift.

## 📋 Struktura projektu

```
access-harmony/
├── index.html           # Główny plik HTML
├── style.css           # Stylowanie responsywne
├── script.js           # Interaktywność i obsługa formularza
├── assets/             # Zasoby
│   ├── logo.svg        # Logo Access Harmony
│   ├── hero-image.svg  # Obrazek hero section
│   ├── testimonial-1.svg
│   ├── testimonial-2.svg
│   └── testimonial-3.svg
└── README.md           # Ten plik
```

## ✨ Sekcje landing page'a

1. **Header** - Logo + numer telefonu (sticky)
2. **Hero** - Headline, subheadline, CTA, benefity
3. **Problem Awareness** - Identyfikacja bolów klientki
4. **How It Works** - 3-krokowy proces + doświadczenia sensoryczne
5. **Testimonials** - Carousel z opiniami klientek
6. **Benefits** - 6 kart z korzyściami
7. **FAQ** - Acordeon z 5 najczęstszymi pytaniami
8. **Final CTA** - Formularz rezerwacji
9. **Footer** - Informacje kontaktowe

## 🎯 Optymalizacje

### Design
- **Mobile-first** - Responsywny na wszystkie urządzenia
- **F-Pattern** - Layout dostosowany do naturalnego czytania
- **Kontrastowe kolory** - Dostępność (WCAG AA+)
- **White space** - 8-point grid system

### Konwersja
- **Single goal** - Jeden cel: booking sesji
- **Risk reversal** - Gwarancja satysfakcji
- **Social proof** - Autentyczne testimoniale
- **Scarcity** - Info o dostępnych miejscach

### Performance
- **Lazy loading** - Obrazy ładują się na żądanie
- **SVG graphics** - Lekkie, skalowalne
- **Minimalistyczny CSS** - Szybkie ładowanie
- **No external JS libraries** - Vanilla JavaScript

## 🎨 Paleta kolorów

| Kolor | Kod | Użycie |
|-------|-----|--------|
| Główny (ciemny niebieski) | #1a3a52 | Tekst, headery, tła |
| Akcentowy (złoty) | #D4A574 | Przyciski, listy, akcenty |
| Pomarańczowy (CTA) | #f97b51 | CTA hover state |
| Tło (beż) | #F5F5F0 | Sekcje background |
| Tekst | #2C3E50 | Główny tekst |
| Jasny tekst | #5A6C7D | Tekst wtórny |

## 📱 Responsywność

- **Desktop** (>1024px) - 2-kolumnowe layouty
- **Tablet** (768px-1024px) - Adaptacyjne siatki
- **Mobile** (<768px) - Single-column, thumb-friendly buttony

## 🔧 Interaktywne elementy

### Formularz
- Walidacja klientów na froncie
- Smooth scroll do formularza
- Komunikacja sukcesu z potwierdzeniem
- Bezpieczne przechowywanie danych

### FAQ
- Acordeon z smooth animacjami
- Keyboard-accessible
- Auto-collapse poprzedniego pytania

### Carousel Testimonials
- Auto-advance co 8 sekund
- Dot-based navigation
- Swipe-friendly

### Animacje
- Intersection observer dla wchodzenia w viewport
- Smooth transitions (300-600ms)
- Respekt dla prefers-reduced-motion

## 🚀 Wdrożenie na seohost.pl

### Krok 1: Przygotowanie plików
```bash
git clone [repo-url]
cd access-harmony
```

### Krok 2: Upload na serwer
1. Zaloguj się do panelu seohost.pl
2. Przejdź do Menedżera plików
3. Stwórz folder `/public_html/access-harmony/`
4. Upload wszystkich plików:
   - `index.html`
   - `style.css`
   - `script.js`
   - folder `assets/`

### Krok 3: Konfiguracja domeny
1. W panelu seohost.pl wskaż domenę na folder
2. Sprawdź: https://twojadomena.pl

### Krok 4: Customize dane
Edytuj w `index.html`:
- Numer telefonu: 535 515 081 → Twój numer
- Email: kontakt@accessharmony.pl → Twój email

### Krok 5: Dodaj własne zdjęcia
Zamień SVG placeholder na prawdziwe zdjęcia:
- `assets/hero-image.jpg`
- `assets/testimonial-1.jpg` itd.

## 📊 Konwersja

Monitoruj metryki:
- **CTR** na CTA (target: >5%)
- **Form completion** (target: >3%)
- **Time on page** (target: >2 min)
- **Scroll depth** (target: >70%)
- **Conversion rate** (target: 0.5%-1%)

## ♿ Dostępność

- **WCAG 2.1 Level AA** - Dostępne dla wszystkich
- **Kontrast tekstu** - Minimum 4.5:1
- **Keyboard navigation** - Pełna obsługa
- **Screen reader friendly** - Semantic HTML

## 🔐 Bezpieczeństwo

- **HTTPS only** - Wymagane
- **GDPR compliance** - Polityka prywatności
- **Form sanitization** - Na backendu

## 📞 Pomoc

1. Sprawdź dokumentację seohost.pl
2. Sprawdź console w DevTools (F12)
3. Skontaktuj się z supportem

---

© 2026 Access Harmony. All rights reserved.
