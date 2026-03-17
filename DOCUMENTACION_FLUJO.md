# Documentacion Tecnica del Aplicativo

## 1) Objetivo del aplicativo
Este proyecto es una SPA en Angular que permite:
- Navegar entre Home, Products y Contact.
- Listar productos desde un mock local.
- Mostrar descuentos con formato de texto (pipe) y resaltado visual (directiva).
- Navegar al detalle de un producto por id en la ruta.

El flujo principal actual esta centrado en el modulo de productos.

## 2) Stack y versionado
- Angular CLI: 21.1.4
- Angular framework: 21.x
- Router: @angular/router
- UI: Bootstrap 5.3.8
- Runner de tests: Vitest (via ng test)

Archivo de referencia:
- package.json

## 3) Configuracion Angular CLI (angular.json)
### Proyecto
- Nombre de proyecto: Angular-Clasic-Pract002
- Tipo: application
- sourceRoot: src
- prefijo de selectors: app

### Schematics por defecto
- Component: standalone false
- Directive: standalone false
- Pipe: standalone false

Esto significa que los artefactos generados por CLI se crean en modo basado en NgModule.

### Build
- Builder: @angular/build:application
- Entry browser: src/main.ts
- TypeScript config: tsconfig.app.json
- Assets: carpeta public
- Styles globales:
  - src/styles.css
  - node_modules/bootstrap/dist/css/bootstrap.min.css
- Scripts globales:
  - node_modules/bootstrap/dist/js/bootstrap.bundle.min.js

### Configuraciones de build
- production:
  - outputHashing all
  - budgets activos
- development:
  - optimization false
  - extractLicenses false
  - sourceMap true

Default de build: production.

### Serve
- Builder: @angular/build:dev-server
- production -> build:production
- development -> build:development

Default de serve: development.

### Test
- Builder: @angular/build:unit-test

## 4) Estructura funcional (alto nivel)
### Bootstrap de app
- src/main.ts
  - Hace bootstrap de AppModule con platformBrowser().

### Modulo raiz
- src/app/app-module.ts
  - Declara componentes principales:
    - App
    - Home
    - Products
    - Contact
    - ProductDetail
  - Declara utilidades de presentacion:
    - OfferHighlightDirective
    - DiscountLabelPipe
  - Importa BrowserModule y AppRoutingModule.

### Ruteo
- src/app/app-routing-module.ts
  - /home -> Home
  - /products -> Products
  - /products/:id -> ProductDetail
  - /contact -> Contact
  - '' redirige a /home
  - '**' redirige a /home

## 5) Modelo y fuente de datos
### Modelo
- src/app/model/products.model.ts
- Interface Product:
  - id: string
  - name: string
  - category: string
  - price: number
  - discount?: number | null
  - description: string

Nota de modelado:
- discount puede venir como numero, null o no venir (undefined por propiedad opcional).

### Mock
- src/app/mocks/products.mock.ts
- Exporta productsList: Product[] con 15 productos de categorias:
  - Tecnologia
  - Deporte
- Incluye casos de discount con valor > 0, 0, null y faltante.

Nota:
- El mock es la unica fuente de datos actual (no hay API ni servicio HTTP).

## 6) Flujo principal de usuario (end-to-end)
### Paso 1: entrar al listado
1. Usuario navega a /products.
2. Se renderiza Products component.
3. Products carga productsList desde el mock.

Archivos:
- src/app/products/products.ts
- src/app/products/products.html

### Paso 2: renderizar tabla
1. products.html itera con *ngFor sobre productsList.
2. trackByProductId mejora render cuando cambia la lista.
3. Se muestran columnas:
   - # (index + 1)
   - Producto
   - Precio
   - Detalle
   - Descuento
   - Accion

Detalles de presentacion:
- Precio usa NumberPipe: number:'1.2-2'.
- Descuento usa:
  - discountLabel pipe para texto.
  - appOfferHighlight directiva para color/peso.

### Paso 3: clic en Editar
1. El boton Editar usa routerLink dinamico:
  - ['/products', product.id]
2. Angular navega a /products/:id.

Archivo:
- src/app/products/products.html

### Paso 4: cargar detalle
1. ProductDetail se subscribe a params del ActivatedRoute.
2. Lee:
  - id
3. Busca en productsList el item por igualdad de id.
4. Si existe, renderiza tarjeta con todos los campos.
5. Si no existe, muestra mensaje de no encontrado.
6. Boton "Volver a productos" regresa a /products.

Archivos:
- src/app/product-detail/product-detail.ts
- src/app/product-detail/product-detail.html

## 7) Personalizaciones UI implementadas
### Directiva de oferta
- src/app/directives/offer-highlight.directive.ts
- Selector: [appOfferHighlight]
- Input: appOfferHighlight (boolean)
- Comportamiento:
  - true -> color verde y font-weight mas alto
  - false -> color gris y font-weight medio

### Pipe de texto de descuento
- src/app/pipes/discount-label.pipe.ts
- Nombre: discountLabel
- Comportamiento:
  - discount > 0 -> "{discount}% OFF"
  - discount <= 0 o null/undefined/NaN -> "Sin oferta"

## 8) Responsabilidad por componente
### App
- src/app/app.ts
- src/app/app.html
- Responsabilidad:
  - Layout principal con navbar.
  - Router outlet para vistas.

### Home
- src/app/home/home.ts
- Pantalla base sin logica de negocio.

### Products
- src/app/products/products.ts
- Responsabilidad:
  - Exponer productsList al template.
  - Definir trackByProductId.
- src/app/products/products.html
  - Tabla de productos y accion de navegacion a detalle.

### ProductDetail
- src/app/product-detail/product-detail.ts
- Responsabilidad:
  - Consumir id por parametro de ruta.
  - Resolver producto desde mock.
- src/app/product-detail/product-detail.html
  - Mostrar detalle completo o fallback de no encontrado.

### Contact
- src/app/contact/contact.ts
- Pantalla base sin logica de negocio.

## 9) Decisiones de diseno tomadas
1. Se uso directiva para color de oferta:
   - Correcto para comportamiento visual de host element.
2. Se uso pipe para texto de descuento:
   - Correcto para transformar un valor en etiqueta legible.
3. Se uso trackBy en *ngFor:
   - Reduce recreacion de DOM cuando cambian filas.
4. Se resolvio detalle por id + mock local:
   - Suficiente para etapa de practica sin backend.

## 10) Riesgos y observaciones tecnicas
1. Sin capa de servicio:
   - Datos acoplados a mock en componente.
   - Escalabilidad limitada para API real.
2. Tests basicos:
   - Specs existentes son minimos (solo creacion de componente).
   - Falta cobertura de flujo de listado/detalle/directiva/pipe.
3. Manejo de navegacion invalida en detalle:
  - Si id no existe, hoy se muestra "No se encontro el producto seleccionado".
  - Se puede reforzar con redireccion automatica.

## 11) Recomendaciones para siguiente iteracion
1. Crear ProductService para centralizar acceso a productsList.
2. Agregar guard o redireccion en detalle cuando id no sea valido.
3. Agregar tests:
   - Unit test de DiscountLabelPipe.
   - Unit test de OfferHighlightDirective.
  - Unit test de ProductDetail con parametros de ruta.
   - Test de template de Products para ngFor y routerLink.
4. Mover textos hardcoded a constantes o i18n si el proyecto crecera.

## 12) Guia rapida para un nuevo desarrollador
### Como correr
1. npm install
2. npm start
3. Abrir http://localhost:4200

### Rutas para validar flujo
1. /products
2. Click en Editar de cualquier fila
3. Revisar detalle en /products/:id
4. Click en "Volver a productos"

### Archivos clave para onboarding
1. src/app/app-routing-module.ts
2. src/app/products/products.ts
3. src/app/products/products.html
4. src/app/product-detail/product-detail.ts
5. src/app/product-detail/product-detail.html
6. src/app/mocks/products.mock.ts
7. src/app/model/products.model.ts
8. src/app/directives/offer-highlight.directive.ts
9. src/app/pipes/discount-label.pipe.ts
10. angular.json

## 13) Resumen ejecutivo
El aplicativo implementa un flujo completo de listado -> navegacion -> detalle con una estructura simple y clara para practica Angular. El core de negocio esta en Products y ProductDetail, apoyado por un mock tipado, un pipe de formato y una directiva visual. La base es funcional para continuar evolucionando hacia una arquitectura con servicios, guardas y mejor cobertura de pruebas.
