export default class ServiceManager {
  constructor(services) {
    this.services = services;
  }

  getServices() {
    return this.services;
  };
  getServiceById(id) {
    return `Service id: ${id}`
  };
  addService(serviceData) {
    return serviceData;
  };
  updateService(id, updatedData) {
    return updatedData;
  };
  deleteService(id) {
    return `Service ${id} deleted`;
  };
};
