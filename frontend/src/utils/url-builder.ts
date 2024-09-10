const API_ORIGIN = import.meta.env.VITE_API_ORIGIN as string;

export const build = (path: string, params: Record<string, string> = {}) => {
  const queryString = new URLSearchParams(params).toString();
  if (queryString) {
    return `${API_ORIGIN}${path}?${queryString}`;
  }
  return `${API_ORIGIN}${path}`;
};
