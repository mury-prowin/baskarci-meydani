const { app, BrowserWindow, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1280, height: 800, autoHideMenuBar: true });
  win.maximize();
  win.loadFile('oyun/index.html');

  autoUpdater.autoDownload = false;
  autoUpdater.on('update-available', async () => {
    const r = await dialog.showMessageBox(win, {
      message: 'Güncelleme var!', buttons: ['Güncelle', 'Sonra'], defaultId: 0, cancelId: 1 });
    if (r.response === 0) autoUpdater.downloadUpdate();
  });
  autoUpdater.on('download-progress', p => win.setProgressBar(p.percent / 100));
  autoUpdater.on('update-downloaded', () => autoUpdater.quitAndInstall(true, true));
  autoUpdater.on('error', e => console.log(e));
  autoUpdater.checkForUpdates().catch(() => {});
});
app.on('window-all-closed', () => app.quit());
