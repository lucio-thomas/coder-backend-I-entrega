import { config } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";
import services from "./data/services.json" with { type: "json" };

const serviceManager = new ServiceManager(services);

console.log(`Catálogo de la concesionaria (PORT=${config.port}, NODE_ENV=${config.nodeEnv})`);
console.table(serviceManager.getServices().map(({ id, name, category, duration, price, available }) => ({
  id, name, category, duration, price, available,
})));
