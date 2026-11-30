export const MAX_RECENT = 5;

export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (name === '') return list;
  const rest = list.filter((item) => item.toLowerCase() !== name.toLowerCase());
  return [name, ...rest].slice(0, MAX_RECENT);
}

export function removeRecent(list: string[], city: string): string[] {
  return list.filter((item) => item.toLowerCase() !== city.toLowerCase());
}