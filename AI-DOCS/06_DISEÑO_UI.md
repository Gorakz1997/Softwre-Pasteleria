# 06 - Lineamientos de Diseño UI y Estética Premium

SweetCost posee una identidad visual premium y acogedora (Cozy & Professional). Todas las interfaces implementadas deben respetar los estilos y esquemas de color definidos en los mockups de `/Img/pwa-front/`.

## Sistema de Diseño

### Paleta de Colores Principal
* **Fondo Principal (Cream)**: `#FFFBEA` (`brand-cream`)
* **Detalles/Bordes (Cream Dark)**: `#F1EDCF` (`brand-cream-dark`)
* **Color Primario (Azul Noche)**: `#172275` (`primary`)
* **Color Secundario (Oliva Suave)**: `#615f48` (`secondary`)
* **Texto sobre Superficie**: `#061157` (`on-surface` / `on-background`)
* **Texto Secundario (Gris)**: `#454651` (`on-surface-variant` o `outline`)

### Tipografía
* **Familia**: **Nunito Sans** de Google Fonts.
* **Títulos (Display/Headline)**: `Nunito Sans` con peso extra bold (`font-extrabold`, `800`) para el branding y títulos destacados.
* **Cuerpo de texto**: `Nunito Sans` con peso regular (`400`) o semi-bold (`600`).

### Iconografía
* Uso exclusivo de **Material Symbols Outlined** para consistencia visual (e.g., `bakery_dining`, `calculate`, `payments`, `upload_file`, `home`, `menu_book`, `person`).

---

## Interacciones y Micro-animaciones
Para dotar a la PWA de una estética viva y de alta calidad:
1. **Efectos Hover en Tarjetas**:
   * Las tarjetas de recetas y beneficios deben usar la clase `.card-hover` para elevarse sutilmente al pasar el ratón:
     ```css
     .card-hover:hover {
         transform: translateY(-4px);
         transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
     }
     ```
2. **Acciones Activas (Active States)**:
   * Los botones interactivos de registro y login deben reducir ligeramente su escala al hacer clic (`active:scale-95`).
3. **Difuminados de Fondo (Backdrop Blur)**:
   * Los encabezados y paneles modales utilizarán la clase `backdrop-blur-md` junto con fondos translúcidos para generar un efecto tipo cristal moderno (glassmorphism).
