# 🧪 Testing Responsive - Guía Práctica

## Inicio Rápido

```bash
cd /Users/morenahoyos/Gonzalo/Proyectos/Software-Pasteleria/pwa-front
npm run dev
# Abre http://localhost:5173
```

---

## 🖥️ Chrome DevTools (Windows/Mac/Linux)

### Abrir Device Mode
1. Abre DevTools: `F12` o `Cmd+Opt+I` (Mac)
2. Click en el icono de dispositivo 📱 (esquina superior izquierda)
3. O presiona `Ctrl+Shift+M` (Windows) / `Cmd+Shift+M` (Mac)

### Dispositivos Preconfigurados
- iPhone SE (375 x 667)
- iPhone 12/13 (390 x 844)
- Samsung Galaxy S20 (360 x 800)
- iPad (768 x 1024)
- iPad Pro (1024 x 1366)

### Testeo Manual
1. Selecciona "Responsive" en el dropdown
2. Ingresa ancho: 375
3. Presiona Enter
4. Usa el slider para variar tamaños

### Throttling (Simular conexión lenta)
1. DevTools → Network
2. Dropdown "No throttling"
3. Selecciona "Fast 3G" o "Slow 3G"

---

## 🦊 Firefox DevTools

### Abrir Modo Responsive
1. Presiona `Ctrl+Shift+M` (Windows) / `Cmd+Shift+M` (Mac)
2. O menú → Tools → Browser Tools → Responsive Design Mode

### Custom Device Size
```
Edit List → Add Custom Device
- Device Name: iPhone SE
- Width: 375
- Height: 667
- Pixel Ratio: 2
```

### User Agent Switching
1. DevTools → Settings
2. Advanced → Override user agent
3. Selecciona dispositivo

---

## 🍎 Safari (Mac)

### Responsive Design Mode
1. Menu → Develop → Enter Responsive Design Mode
2. O presiona `Cmd+Ctrl+R`

### Device Selection
- iPhone models (SE, 12, 13, 14, 15)
- iPad models (regular, Air, Pro)
- Android devices

### Zoom Testing
1. Zoom in/out: `Cmd + Plus/Minus`
2. Observa cómo se adaptan los layouts

---

## 📊 Testing Checklist

### Móvil (375px - 480px)

#### Header
- [ ] Logo visible y accesible
- [ ] Navegación ocultada (no debería verse)
- [ ] Botón "Cerrar" en lugar de "Cerrar sesión"
- [ ] Sin horizontal scroll

#### Typography
- [ ] Títulos legibles sin zoom
- [ ] Párrafos con line-height adecuado
- [ ] Tamaño de fuente escalable

#### Formularios
- [ ] Inputs con tamaño mínimo 44px de altura
- [ ] Botones clickeables
- [ ] Labels visibles
- [ ] Sin zoom al hacer focus en input

#### Layout
- [ ] Una columna en grids
- [ ] Espacios reducidos (14px gaps)
- [ ] Cards con padding compacto (18px)
- [ ] Imágenes escaladas correctamente

#### Interacción
- [ ] Botones responden al click
- [ ] Links navegables
- [ ] Formularios funcionales

---

### Tablet (768px - 900px)

#### Header
- [ ] Logo y brand visibles
- [ ] Navegación aún oculta (< 900px)
- [ ] Botones adaptables

#### Typography
- [ ] Más grandes que móvil
- [ ] Legibles sin zoom

#### Layout
- [ ] Una columna en grids (768px)
- [ ] Dos columnas si > 860px
- [ ] Gaps medianos (18px)

#### Cards
- [ ] Padding medio (24px)
- [ ] Border radius 24px
- [ ] Espaciado proporcional

---

### Desktop (1024px+)

#### Header
- [ ] Navegación visible (Inicio, Recetas, Dashboard, Generador)
- [ ] Badge de usuario visible
- [ ] Botón "Cerrar sesión" completo

#### Layout
- [ ] Dos columnas en MisRecetas
- [ ] Tres columnas en grids
- [ ] Gaps generosos (24px)

#### Cards
- [ ] Padding completo (32px)
- [ ] Border radius 28-32px
- [ ] Espaciado generoso

---

## 🎮 Páginas a Testear

### 1. Landing Page (/)
```
Desktop:  Hero (izq) + Ilustración (der)
Tablet:   Stack 1 columna
Móvil:    Stack 1 columna, cards responsivas
```

**Verificar**:
- [ ] Hero panel visible
- [ ] Botones ("Crear cuenta", "Probar generador")
- [ ] Feature cards en grid
- [ ] Sin overflow horizontal

### 2. Login (/login)
```
Todos: Form centrado
```

**Verificar**:
- [ ] Email input grande en móvil
- [ ] Botón login clickeable
- [ ] Link a registro visible
- [ ] Mensajes de error claros

### 3. Registro (/registro)
```
Todos: Form centrado
```

**Verificar**:
- [ ] Campos visibles
- [ ] Botón registro clickeable
- [ ] Validaciones visibles

### 4. Dashboard (/dashboard)
```
Desktop:  Stats 3-col + Recetas grid
Tablet:   Stats 2-col + Recetas grid
Móvil:    Stats 1-col + Recetas 1-col
```

**Verificar**:
- [ ] Stat numbers escalables
- [ ] Recipe cards responsive
- [ ] Grids adapten correctamente

### 5. Mis Recetas (/mis_recetas)
```
Desktop:  Form (izq 1.2fr) + Lista (der 0.8fr)
Tablet:   Stack 1 columna
Móvil:    Stack 1 columna
```

**Verificar**:
- [ ] Form y lista se ven bien
- [ ] Campos accesibles
- [ ] Botón "Crear receta" clickeable
- [ ] Lista de recetas responsive

### 6. Detalle de Receta (/recipes/:id)
```
Todos: Single column
```

**Verificar**:
- [ ] Título visible
- [ ] Ingredientes en lista
- [ ] Instrucciones legibles
- [ ] Link "Volver" funciona

### 7. Generador (/generador)
```
Desktop:  Input (izq) + Resultado (der)
Tablet:   Stack 1 columna
Móvil:    Stack 1 columna
```

**Verificar**:
- [ ] Input seed visible
- [ ] Botón "Generar receta" clickeable
- [ ] Resultado se muestra correcto
- [ ] Botón "Guardar receta" funciona

---

## 🔍 Comandos Útiles en DevTools

### Console (Verificar viewport)
```javascript
// Chrome/Firefox
console.log(window.innerWidth + 'x' + window.innerHeight);

// Simular orientación
window.orientation

// Media queries activas
matchMedia('(max-width: 480px)').matches  // true/false
```

### Network (Performance)
```
DevTools → Network → Performance
- Refresh page
- Observa:
  - CSS: 7.89 kB
  - JS: 182.59 kB
  - Total: ~190 kB
```

### Lighthouse (Auditoría)
```
DevTools → Lighthouse
- Performance
- Accessibility
- Best Practices
- SEO
```

---

## 📱 Dispositivos Reales

### Conectar iPhone a Mac
1. Xcode → Window → Devices and Simulators
2. Selecciona dispositivo
3. Safari → Develop → [Dispositivo] → [Tu APP]
4. DevTools de Safari se abre

### Conectar Android a Mac
1. Chrome → Menu → Settings → Devices
2. ADB (Android Debug Bridge) instalado
3. `adb devices` en terminal
4. DevTools remoto activo

---

## 🎯 Puntos de Verificación Clave

### 1. No Horizontal Scroll
```javascript
// En console
document.documentElement.scrollWidth === window.innerWidth
// Debería ser: true
```

### 2. Touch Targets Mínimos
```javascript
// Verificar botones tienen altura mínima
document.querySelectorAll('button').forEach(btn => {
  const height = btn.offsetHeight;
  console.log(`Button height: ${height}px ${height >= 44 ? '✓' : '✗'}`);
});
```

### 3. Font Size en Inputs
```javascript
// Inputs deben tener 16px para evitar zoom en iOS
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(inp => {
  const fontSize = window.getComputedStyle(inp).fontSize;
  console.log(`Font size: ${fontSize}`);
});
```

### 4. Meta Viewport
```html
<!-- Verificar en index.html -->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<!-- ✓ Present -->
```

---

## 🐛 Debugging Común

### "Texto muy pequeño en móvil"
```css
/* Verificar que uses clamp() o media query */
font-size: clamp(0.9rem, 2vw, 1rem);
```

### "Botones no clickeables"
```css
/* Verificar min-height y min-width */
button {
  min-height: 44px;
  min-width: 44px;
}
```

### "Scroll horizontal"
```javascript
// Encontrar elemento que overflow
const width = window.innerWidth;
document.querySelectorAll('*').forEach(el => {
  if (el.offsetWidth > width) {
    console.log('Overflow:', el.className, el.offsetWidth);
  }
});
```

### "Header se superpone"
```css
/* Header tiene sticky + z-index */
.header {
  position: sticky;
  top: 0;
  z-index: 50;
}

/* El contenido debe tener margin-top o padding-top */
main {
  margin-top: 0;  /* Si es necesario, ajusta esto */
}
```

---

## 📊 Reportar Problemas

Si encuentras un issue:

1. **Screenshot**: Toma pantalla del problema
2. **Device**: Especifica dispositivo y tamaño
3. **Browser**: Chrome/Firefox/Safari y versión
4. **Steps**: Pasos para reproducir
5. **Console**: Abre console y copia errores

Ejemplo:
```
Device: iPhone SE (375px)
Browser: Safari 15
Issue: Header button texto corta
Steps: Abre /dashboard, mira button "Cerrar"
Expected: "Cerrar" completo
Actual: "Cerr..." truncado
```

---

## ✅ Green Lights (Está bien)

- [ ] Texto legible sin zoom
- [ ] Botones clickeables (44x44px)
- [ ] Sin horizontal scroll
- [ ] Layouts adaptan correctamente
- [ ] Imágenes no overflow
- [ ] Formularios funcionales
- [ ] Navigation accesible
- [ ] Focus rings visibles

---

## 🚀 Performance Targets

| Métrica | Target | Actual |
|---------|--------|--------|
| CSS Size | < 10 kB | 7.89 kB ✅ |
| JS Size | < 250 kB | 182.59 kB ✅ |
| Build Time | < 5s | 1.92s ✅ |
| LCP | < 2.5s | ← Medir |
| FID | < 100ms | ← Medir |
| CLS | < 0.1 | ← Medir |

---

## 📞 Recursos Útiles

- [Chrome DevTools Guide](https://developer.chrome.com/docs/devtools/)
- [MDN: Responsive Design](https://developer.mozilla.org/es/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [CSS-Tricks: Mobile-First](https://www.smashingmagazine.com/2018/02/media-queries-level-4/)
- [Web.dev: Responsive](https://web.dev/responsive-web-design-basics/)

---

**Last Updated**: 4 de julio de 2026  
**Build Status**: ✅ Production Ready  
**Tested Breakpoints**: 375px, 480px, 768px, 900px, 1920px
