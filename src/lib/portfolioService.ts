export const fetchProjects = async () => {
  const res = await fetch('/api/projects');
  if (!res.ok) return [];
  const json = await res.json();
  return json.data || [];
}

export const fetchCertificates = async () => {
  const res = await fetch('/api/certificates');
  if (!res.ok) return [];
  const json = await res.json();
  return json.data || [];
}

export const fetchTechStacks = async () => {
  const res = await fetch('/api/tech');
  if (!res.ok) return [];
  const json = await res.json();
  return json.data || [];
}