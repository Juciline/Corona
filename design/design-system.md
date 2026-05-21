# CaronaShare - Design System

## Identidade Visual

### Conceito
"Conexão Humana" — um design que transmite confiança, proximidade e mobilidade.
Estilo clean com toques de calor humano, evocando a sensação de compartilhar
uma jornada com alguém de confiança.

### Direção Estética
- **Tom**: Confiantes, acolhedor, moderno
- **Personalidade**: Confiável mas amigável, profissional mas humano
- **Diferenciação**: Mapas integrados como elemento visual central, cards com profundidade sutil

---

## Cores

### Primária
```css
--color-primary: #1B6B4A;        /* Verde floresta — confiança, natureza */
--color-primary-light: #2D9D6E;   /* Hover states */
--color-primary-dark: #0F4A32;    /* Active states */
--color-primary-50: #E8F5EF;      /* Backgrounds sutis */
```

### Secundária
```css
--color-secondary: #F59E0B;       /* Âmbar — energia, calor */
--color-secondary-light: #FCD34D; /* Highlights */
--color-secondary-dark: #D97706;  /* CTA importantes */
```

### Neutros
```css
--color-gray-50: #F9FAFB;
--color-gray-100: #F3F4F6;
--color-gray-200: #E5E7EB;
--color-gray-300: #D1D5DB;
--color-gray-400: #9CA3AF;
--color-gray-500: #6B7280;
--color-gray-600: #4B5563;
--color-gray-700: #374151;
--color-gray-800: #1F2937;
--color-gray-900: #111827;
```

### Semânticas
```css
--color-success: #10B981;    /* Confirmação, aceito */
--color-warning: #F59E0B;    /* Atenção, pendente */
--color-error: #EF4444;      /* Erro, rejeitado */
--color-info: #3B82F6;       /* Informação */
```

### Tema Escuro
```css
--color-bg-dark: #0F172A;
--color-surface-dark: #1E293B;
--color-text-dark: #F8FAFC;
```

---

## Tipografia

### Fontes
- **Display/Headings**: "Plus Jakarta Sans" — geométrica, moderna, confiante
- **Body**: "DM Sans" — legível, amigável, boa para UI
- **Monospace**: "JetBrains Mono" — para preços e dados

### Escala
```css
--text-xs: 0.75rem;     /* 12px - captions */
--text-sm: 0.875rem;    /* 14px - small labels */
--text-base: 1rem;      /* 16px - body */
--text-lg: 1.125rem;    /* 18px - subtitles */
--text-xl: 1.25rem;     /* 20px - card titles */
--text-2xl: 1.5rem;     /* 24px - section titles */
--text-3xl: 1.875rem;   /* 30px - page titles */
--text-4xl: 2.25rem;    /* 36px - hero */
```

### Pesos
```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

---

## Espaçamento

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
```

---

## Bordas e Sombras

```css
--radius-sm: 0.375rem;   /* 6px */
--radius-md: 0.5rem;     /* 8px */
--radius-lg: 0.75rem;    /* 12px */
--radius-xl: 1rem;       /* 16px */
--radius-full: 9999px;

--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1);
--shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);
--shadow-xl: 0 20px 25px -5px rgba(0,0,0,0.1);
```

---

## Componentes

### Button
```jsx
// Primary
<button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold
  hover:bg-primary-dark transition-colors">
  Oferecer Carona
</button>

// Secondary
<button className="border-2 border-primary text-primary px-6 py-3 rounded-lg
  font-semibold hover:bg-primary-50 transition-colors">
  Buscar Carona
</button>

// Ghost
<button className="text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-100
  transition-colors">
  Cancelar
</button>
```

### Card (Ride Card)
```jsx
<div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
  <div className="flex items-center gap-4 mb-4">
    <img className="w-12 h-12 rounded-full" src={avatar} />
    <div>
      <h3 className="font-semibold">{driverName}</h3>
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4 text-secondary" />
        <span className="text-sm text-gray-600">{rating}</span>
      </div>
    </div>
    <span className="ml-auto text-2xl font-bold text-primary">
      R$ {price}
    </span>
  </div>
  <div className="flex items-center gap-3 mb-3">
    <div className="flex flex-col items-center">
      <div className="w-3 h-3 rounded-full bg-primary" />
      <div className="w-0.5 h-8 bg-gray-300" />
      <div className="w-3 h-3 rounded-full bg-secondary" />
    </div>
    <div className="flex-1">
      <p className="font-medium">{origin}</p>
      <p className="text-sm text-gray-500 mt-4">{destination}</p>
    </div>
  </div>
  <div className="flex items-center justify-between text-sm text-gray-500">
    <span>{date} às {time}</span>
    <span>{seats} vagas</span>
  </div>
</div>
```

### Input
```jsx
<div className="space-y-1">
  <label className="text-sm font-medium text-gray-700">Origem</label>
  <input className="w-full px-4 py-3 border border-gray-300 rounded-lg
    focus:ring-2 focus:ring-primary focus:border-transparent
    placeholder:text-gray-400" />
</div>
```

### Badge
```jsx
// Status badges
<span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary">
  Confirmada
</span>
<span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700">
  Pendente
</span>
<span className="px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700">
  Cancelada
</span>
```

### Rating Stars
```jsx
<div className="flex gap-0.5">
  {[1,2,3,4,5].map(i => (
    <Star
      key={i}
      className={`w-5 h-5 ${i <= rating ? 'fill-secondary text-secondary' : 'text-gray-300'}`}
    />
  ))}
</div>
```

### Avatar
```jsx
<img className="w-10 h-10 rounded-full object-cover border-2 border-primary-50" />
// Fallback com iniciais
<div className="w-10 h-10 rounded-full bg-primary-50 text-primary
  flex items-center justify-center font-semibold">
  {initials}
</div>
```

### Map Container
```jsx
<div className="w-full h-[400px] rounded-xl overflow-hidden shadow-md">
  <MapContainer center={center} zoom={13}>
    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
  </MapContainer>
</div>
```

---

## Layout

### Grid
- Container max: 1280px
- Grid: 12 colunas, gap 24px
- Mobile: 1 coluna, padding 16px
- Tablet: 2 colunas, padding 24px
- Desktop: 3 colunas para cards, 2 para formulários

### Breakpoints
```css
--screen-sm: 640px;
--screen-md: 768px;
--screen-lg: 1024px;
--screen-xl: 1280px;
```

### Espaçamento de Página
```jsx
<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
```

---

## Acessibilidade (WCAG 2.1 AA)

- Contraste mínimo 4.5:1 para texto normal
- Contraste mínimo 3:1 para texto grande (18px+)
- Todos os elementos interativos focáveis via teclado
- Labels em todos os inputs
- Alt text em todas as imagens
- ARIA labels em ícones sem texto
- Skip to main content link
- Focus ring visível: `ring-2 ring-primary ring-offset-2`
