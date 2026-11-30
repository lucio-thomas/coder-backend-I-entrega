import { config } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";
import services from './data/services.js'

const serviceManager = new ServiceManager(services);

console.log(serviceManager);
console.log(`Corriendo server en port ${config.port}`);
