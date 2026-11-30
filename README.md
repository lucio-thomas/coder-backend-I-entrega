# Administrador de servicios de una concesionaria

Preentrega de **Programación Backend I: Desarrollo Avanzado de Backend**. Proyecto de Node.js con módulos ESM que administra un catálogo de turnos y reservas para una concesionaria que alquila, compra y vende autos.

## Instalación y ejecución

Usá Node.js 24 o superior. Desde la carpeta del repositorio, ejecutá:

```bash
npm ci
```

Creá un archivo `.env` junto a `package.json` usando `.env.example` como plantilla y completalo con estos valores:

```dotenv
PORT=8080
NODE_ENV=development
```

Ambas variables son obligatorias. `PORT` indica el puerto configurado y `NODE_ENV` identifica el entorno de ejecución.

```bash
npm start
```

La aplicación muestra el catálogo inicial en la consola. `ServiceManager` carga los datos iniciales desde `src/data/services.json` al instanciarse en `src/app.js`. Los cambios del catálogo se mantienen en memoria durante la ejecución.

## Servicios

| Campo | Descripción |
| --- | --- |
| `id` | Identificador numérico generado por el administrador al dar de alta un servicio. |
| `name` | Nombre del servicio. |
| `description` | Detalle del turno o de la reserva. |
| `duration` | Duración en minutos. |
| `price` | Importe de ejemplo en pesos argentinos. Cero indica un servicio gratuito. |
| `category` | `alquiler`, `compra` de usados por la concesionaria o `venta` a clientes. |
| `available` | Booleano que indica si el servicio está disponible. |

## Ejemplos de uso

```js
import ServiceManager from "./src/managers/ServiceManager.js";
import services from "./src/data/services.json" with { type: "json" };

const manager = new ServiceManager(services);

console.log(manager.getServices());
console.log(manager.getServiceById(0));

const nuevo = manager.addService({
  name: "Turno para consultar financiación",
  description: "Revisión de opciones de financiación para la compra de un auto.",
  duration: 30,
  price: 0,
  category: "venta",
  available: true,
});

console.log(manager.updateService(nuevo.id, { available: false }));
console.log(manager.deleteService(nuevo.id));
```

`addService` lanza un error si falta un campo obligatorio y genera el ID automáticamente. `updateService` permite actualizar campos del servicio y conserva su ID. La búsqueda, la actualización y la eliminación devuelven `null` si el ID no existe.
