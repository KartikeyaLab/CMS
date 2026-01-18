const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getCustomers: () => ipcRenderer.invoke("get-customers"),
  addCustomer: (customer) => ipcRenderer.invoke("add-customer", customer),
  updateCustomer: (id, data) =>
    ipcRenderer.invoke("update-customer", { id, data }),
  deleteCustomer: (id) => ipcRenderer.invoke("delete-customer", id),
});
