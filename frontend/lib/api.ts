
import ky from "ky";

const api = ky.create({
  prefixUrl: "http://localhost:8000",
  timeout: 30000,
});


export interface UniversityRecommendation {
    university_id: number;
    university_name: string;
    program_name: string;
    location: string | null;
    website: string | null;
}

export interface PredictionResult {
  predicted_field: string;
  confidence: number;
  recommended_universities: UniversityRecommendation[];
}

export async function submitPrediction(data: Record<string, number>): Promise<PredictionResult> {
  return api.post("predict", { json: data }).json();
}

export interface Program {
  id: number;
  name: string;
  category: string;
  description: string;
  duration?: string;
  degree?: string;
}

export async function getPrograms(universityId: number): Promise<Program[]> {
  return api.get(`university/${universityId}/programs`).json();
}

export async function deleteProgram(universityId: number, programId: number): Promise<void> {
  return api.delete(`university/${universityId}/programs/${programId}`).json();
}

export async function createProgram(universityId: number, data: Omit<Program, "id">): Promise<{ message: string; id: number }> {
    return api.post(`university/${universityId}/programs`, { json: data }).json();
}

export async function registerUniversity(data: any): Promise<{ message: string }> {
    return api.post("university/register", { json: data }).json();
}

export async function adminLogin(data: any): Promise<{ admin_id: number }> {
    return api.post("admin/login", { json: data }).json();
}

export async function getAdminStats(): Promise<any> {
    return api.get("admin/stats").json();
}

export async function getAdminUniversities(): Promise<any[]> {
    return api.get("admin/universities").json();
}

export async function approveUniversity(id: number): Promise<void> {
    return api.put(`admin/universities/${id}/approve`).json();
}

export async function rejectUniversity(id: number): Promise<void> {
    return api.put(`admin/universities/${id}/reject`).json();
}

export async function trackEvent(data: { university_id: number, event_type: "impression" | "click" }): Promise<void> {
    // Fire and forget, don't await response to avoid blocking UI
    api.post("university/track", { json: data });
}

export async function getUniversityStats(universityId: number): Promise<{ impressions: number, clicks: number }> {
    return api.get(`university/${universityId}/stats`).json();
}

export async function searchPrograms(q?: string, category?: string): Promise<any[]> {
    const searchParams = new URLSearchParams();
    if (q) searchParams.append("q", q);
    if (category) searchParams.append("category", category);
    
    return api.get("university/programs/search", { searchParams }).json();
}
