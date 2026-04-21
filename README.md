# Prueba Técnica: Simulador y Listador de Productos Financieros

## Descripción

Aplicación Next.js que permite:

- Listar productos financieros (cuentas de ahorro) con filtros.
- Simular la rentabilidad de una inversión con validaciones y cálculo de interés.
- Registrar la intención de apertura de cuenta con validación de recaptcha simulado.

---

## 1. Listar productos financieros

- **Página:** `/products`
- Muestra un listado de productos financieros cargados desde un archivo JSON local.
- Permite filtrar por nombre o tipo mediante búsqueda en tiempo real con debounce.

### Renderizado

La página utiliza **ISR (Incremental Static Regeneration)** mediante la opción `revalidate`.

Esto permite:

- Servir una versión estática del listado de productos
- Regenerar la página de forma periódica en segundo plano
- Mantener un alto rendimiento sin sacrificar la actualización de datos

### Justificación

Se utiliza ISR porque los productos financieros:

- Cambian con baja frecuencia
- No requieren actualización en tiempo real
- Se benefician del caching para mejorar el rendimiento de la aplicación

## 2. Simular la rentabilidad

- **Página:** `/simulator`
- Formulario con monto inicial, aporte mensual y número de meses.
- La tasa de interés de los productos se maneja como tasa mensual.

### Modelo de cálculo

El simulador utiliza interés compuesto con aportes periódicos al final de cada mes:

- Fórmula iterativa:

```
Montoₙ₊₁ = Montoₙ × (1 + tasa) + c
```

Donde:

- Montoₙ: saldo del mes actual
- tasa: tasa de interés mensual
- c: aporte mensual

---

## 3. Registrar intención de apertura

- **Página:** `/onboarding`
- Formulario con:
  - Nombre completo
  - Documento de identidad
  - Correo electrónico
  - Campo oculto para reCAPTCHA

El flujo de reCAPTCHA está integrado y requiere configuración mediante variables de entorno para su funcionamiento.

Al enviar el formulario, se muestra un mensaje de éxito junto con un **código de solicitud (UUID simulado)** que representa la confirmación del registro.

---

## Instalación y ejecución

1. Copiar las variables de entorno en el archivo `.env`

```bash
pnpm install
pnpm dev
```

## 4. Plus – Backend con NestJS (Arquitectura desacoplada)

Como mejora adicional, se implementó un **backend con NestJS** para reemplazar el uso de datos estáticos en el frontend.

### Arquitectura

- El frontend en Next.js deja de consumir el archivo JSON local.
- Los productos financieros ahora se obtienen desde una API REST construida en NestJS.
- El backend expone el siguiente endpoint: `/products`

## Instalación y ejecución del backend (NestJS)

Para ejecutar el backend del proyecto es necesario tener Node.js y pnpm instalados.

### 1. Entrar a la carpeta del backend

```bash
cd backend
npm install
npm run start:dev
```
