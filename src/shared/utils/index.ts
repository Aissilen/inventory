/**
 * Загружает данные сначала из localStorage, если нет — из API, затем сохраняет в localStorage
 */
export async function loadWithLocalStorage<T>(
  storageKey: string,
  fetchApi: () => Promise<T>,
): Promise<T> {
  const local = localStorage.getItem(storageKey);
  if (local) {
    return JSON.parse(local) as T;
  } else {
    const data = await fetchApi();
    localStorage.setItem(storageKey, JSON.stringify(data));
    return data;
  }
}
