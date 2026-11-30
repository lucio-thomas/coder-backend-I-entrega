const serviceFields = ["name", "description", "duration", "price", "category", "available"];

export default class ServiceManager {
  constructor(services = []) {
    this.services = services.map((service) => ({ ...service }));
    this.nextId = Math.max(-1, ...this.services.map((service) => service.id)) + 1;
  }

  getServices() {
    return this.services.map((service) => ({ ...service }));
  }

  getServiceById(id) {
    const service = this.services.find((service) => service.id === id);
    return service ? { ...service } : null;
  }

  addService(serviceData) {
    const missingField = serviceFields.find((field) => {
      const value = serviceData?.[field];
      return value == null || (typeof value === "string" && value.trim() === "");
    });

    if (missingField) {
      throw new Error(`Falta el campo requerido: ${missingField}`);
    }

    const { name, description, duration, price, category, available } = serviceData;
    const service = { id: this.nextId, name, description, duration, price, category, available };
    this.services.push(service);
    this.nextId += 1;
    return { ...service };
  }

  updateService(id, updatedData) {
    const service = this.services.find((service) => service.id === id);
    if (!service) return null;

    for (const field of serviceFields) {
      if (Object.hasOwn(updatedData, field)) {
        service[field] = updatedData[field];
      }
    }
    return { ...service };
  }

  deleteService(id) {
    const index = this.services.findIndex((service) => service.id === id);
    if (index === -1) return null;

    const [deletedService] = this.services.splice(index, 1);
    return deletedService;
  }
}
