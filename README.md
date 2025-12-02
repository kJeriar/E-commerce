# Galaxy Store – E-commerce Frontend (Módulo 2)

Este proyecto corresponde al **MVP del frontend de un e-commerce** desarrollado para el Módulo 2.  
La temática elegida es una tienda ficticia de **naves espaciales y tecnología futurista** llamada _Galaxy Store_.

## 1. Tecnologías utilizadas

- **HTML5 semántico** (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **Bootstrap 5** (CDN):
  - Grid system (`container`, `row`, `col-*`).
  - Componentes: `navbar`, `card`, `button`, `badge`.
  - Utilidades para espaciado, tipografía y display responsivo.
- **JavaScript básico**:
  - `querySelector`, `addEventListener`.
  - Manejo de arrays/objetos.
  - Manipulación del DOM.
  - Uso de `localStorage` para simular el carrito.
- Control de versiones con **Git/GitHub**.

## 2. Estructura del proyecto

```bash
ecommerce-frontend-m2/
├── index.html          # Home: grilla de productos
├── product.html        # Detalle de producto (dinámico por ID en la query string)
├── cart.html           # Carrito simulado
├── assets/
│   ├── css/
│   │   └── styles.css  # Estilos personalizados
│   ├── js/
│   │   └── main.js     # Lógica de productos y carrito
│   └── img/            # Carpeta reservada para imágenes locales (opcional)
└── README.md
```

## 3. Funcionalidades principales (MVP)

- **Home (`index.html`)**
  - Muestra una **grilla de cards** de productos generadas desde un **arreglo de objetos en `main.js`**.
  - Cada card incluye:
    - Imagen, nombre, descripción corta y precio.
    - Botón **“Ver más”** que lleva a la página de detalle (`product.html?id=ID`).
    - Botón **“Agregar al carrito”** que actualiza el contador del carrito en el navbar.

- **Detalle de producto (`product.html`)**
  - Obtiene el `id` desde la query string (?id=1, ?id=2, etc.).
  - Renderiza dinámicamente la información completa del producto.
  - Botón **“Agregar al carrito”** que suma al contador.
  - Enlace para ir al carrito.

- **Carrito (`cart.html`)**
  - Lee los datos del carrito desde `localStorage`.
  - Muestra una tabla con:
    - Nombre del producto.
    - Cantidad.
    - Precio unitario.
    - Subtotal por producto.
  - Calcula y muestra el **total** del carrito.
  - Botón **“Vaciar carrito”** que limpia `localStorage` y actualiza la vista.

- **Navbar (presente en todas las páginas)**
  - Links a **Inicio**, **Carrito** y **Contacto** (footer).
  - Badge con el **contador de ítems** del carrito que se actualiza en tiempo real.

## 4. Responsividad

El layout está pensado bajo el enfoque **mobile-first**:

- En móviles (≤ 420px), las cards se muestran en una columna.
- En pantallas medianas y grandes (≥ 1024px), se distribuyen en múltiples columnas usando la grid de Bootstrap.
- La navegación y los textos se adaptan usando utilidades de Bootstrap.

## 5. Cómo ejecutar el proyecto en local

1. Descarga o clona este repositorio.
2. Abre el archivo `index.html` en tu navegador (doble clic o “Abrir con…”).
3. Navega entre **Inicio**, **Detalle de producto** y **Carrito** usando la barra de navegación.

> No se requiere servidor ni backend: es un proyecto 100% frontend estático.

## 6. Cómo subirlo a GitHub

1. Crea un repositorio público llamado, por ejemplo, `ecommerce-frontend-m2` en GitHub.
2. En tu carpeta local del proyecto, inicializa Git y realiza los commits:

```bash
git init
git add .
git commit -m "feat: estructura base del proyecto"
git commit -m "feat: logica de productos y carrito en JS"
git commit -m "style: ajustes de diseño y README"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ecommerce-frontend-m2.git
git push -u origin main
```

3. Copia la URL de tu repositorio público y agrégala en el README (en esta misma sección o debajo).

## 7. Deploy opcional con GitHub Pages

1. En tu repositorio de GitHub, ve a **Settings → Pages**.
2. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`.
3. Guarda los cambios y espera a que GitHub genere la URL.
4. Podrás acceder a tu e-commerce desde una URL del tipo:

`https://tu-usuario.github.io/ecommerce-frontend-m2/`

---

Este proyecto está preparado para cumplir la rúbrica del módulo:  
HTML5 semántico, Bootstrap + diseño responsivo, JS/DOM para el carrito, navegación clara y README documentado.
