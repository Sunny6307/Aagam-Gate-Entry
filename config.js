// EDIT THE THREE VALUES BELOW, then upload this folder to GitHub Pages.
//
// API_BASE_URL : address of your backend API, no trailing slash (the backend is in aspl-backend.zip).
// CLIENT_ID    : "Application (client) ID" of the sign-in app registration in Microsoft Entra.
// TENANT_ID    : "Directory (tenant) ID" of the ASPL Microsoft 365 tenant.
// REQUIRED_SLOTS: items that must be added before saving. Choose from: front, back, top, left, right, challan, video.
window.APP_CONFIG = {
  API_BASE_URL: 'https://YOUR-BACKEND-URL',
  CLIENT_ID: 'YOUR-SIGN-IN-APP-CLIENT-ID',
  TENANT_ID: 'YOUR-TENANT-ID',
  ACCESS_CODE: '',
  REQUIRED_SLOTS: ['front', 'back', 'top', 'left', 'right']
};
