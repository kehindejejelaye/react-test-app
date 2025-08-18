const adConfig = {
  clientId: import.meta.env.VITE_AD_CLIENT_ID, // "c0492873-cdf0-409d-8035-dea3aa764b00"
  tenantId: import.meta.env.VITE_AD_TENANT_ID, // "ebd39e7e-31bc-4973-bc73-fef8e127d164"
  readScopeUrl: import.meta.env.VITE_AD_READ_SCOPE_URL, // "api://.../Expense.Read"
  writeScopeUrl: import.meta.env.VITE_AD_WRITE_SCOPE_URL, // "api://.../Expense.Write"
  apiEndpointUrl: import.meta.env.VITE_AD_API_ENDPOINT_URL // "https://localhost:40351/api"
};

export const msalConfig = {
  auth: {
    clientId: adConfig.clientId,
    authority: `https://login.microsoftonline.com/${adConfig.tenantId}`,
    redirectUri: "https://react-test-app-kohl.vercel.app/", // your React app URL
  }
};

export const loginRequest = {
  scopes: [adConfig.readScopeUrl, adConfig.writeScopeUrl]
};

export const apiConfig = {
  endpoint: adConfig.apiEndpointUrl
};

console.log("clientId", import.meta.env.VITE_AD_CLIENT_ID);
console.log("tenantId", import.meta.env.VITE_AD_TENANT_ID);
console.log("readUrl", import.meta.env.VITE_AD_READ_SCOPE_URL);
console.log("writeUrl", import.meta.env.VITE_AD_WRITE_SCOPE_URL);
