const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const Datastore = require("nedb-promises");

// This creates the actual database file on the user's computer
const db = Datastore.create({
  filename: path.join(app.getPath("userData"), "customers.db"),
  autoload: true,
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // Use path.join to ensure the path is absolute and correct
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // Helpful for debugging: This will show you the exact path it's looking for
  console.log("Looking for preload at:", path.join(__dirname, "preload.js"));

  win.loadFile("index.html");
}

// Database Listeners
ipcMain.handle("get-customers", async () => {
  return await db.find({});
});

ipcMain.handle("add-customer", async (event, customer) => {
  return await db.insert(customer);
});

ipcMain.handle("update-customer", async (event, { id, data }) => {
  return await db.update({ _id: id }, { $set: data }, {});
});

ipcMain.handle("delete-customer", async (event, id) => {
  return await db.remove({ _id: id }, {});
});

app.whenReady().then(createWindow);
