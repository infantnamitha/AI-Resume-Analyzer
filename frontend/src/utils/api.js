const BASE = "/api";

export async function uploadResume(formData) {
  const res = await fetch(`${BASE}/resume/upload/`, { method: "POST", body: formData });
  return res.json();
}
export async function getSkills() {
  const res = await fetch(`${BASE}/skills/`);
  return res.json();
}
export async function matchRoles() {
  const res = await fetch(`${BASE}/roles/match/`);
  return res.json();
}
export async function getSkillGaps(role) {
  const res = await fetch(`${BASE}/gaps/${encodeURIComponent(role)}/`);
  return res.json();
}
export async function generateQuestions(role) {
  const res = await fetch(`${BASE}/interview/generate/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role }),
  });
  return res.json();
}
export async function getFeedback(question, answer, role) {
  const res = await fetch(`${BASE}/interview/feedback/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, answer, role }),
  });
  return res.json();
}
