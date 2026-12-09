/* 現場查核 App 設定檔：完成 Google Cloud 設定後，把「用戶端 ID」貼到 googleClientId 的引號中 */
window.APP_CONFIG = {
  /* Google OAuth 用戶端 ID（例：1234567890-abcdefg.apps.googleusercontent.com）。
     留空時 App 仍可離線填寫、儲存、產出 PDF，只是不能上傳 Google Drive、也不會在 iPad 之間同步。 */
  googleClientId: '328044380042-g12qlt8o29hqq9n7hhdmc5fp4tej89e4.apps.googleusercontent.com',

  /* Google 登入後回到 App 的網址。留空＝自動使用目前網址（例：https://xxx.github.io/apcf-audit/）。
     必須和 Google Cloud「已授權的重新導向 URI」完全相同。 */
  redirectUri: '',

  /* 查核紀錄同步用的 Drive 資料夾（放在「我的雲端硬碟」最上層，請勿手動修改裡面的檔案） */
  dataFolder: '空污費查核_紀錄資料',

  /* PDF 上傳路徑的預設值（每台 iPad 可在畫面上自行修改） */
  defaultDrivePath: '空污費查核(ipad)'
};
