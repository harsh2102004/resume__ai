const apiBaseUrl =
  import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL;

export const getApiUrl = (path) => {
  if (!apiBaseUrl) {
    throw new Error(
      "API URL is missing. Add VITE_API_URL to client/.env and restart the client."
    );
  }

  return `${apiBaseUrl}${path}`;
};
