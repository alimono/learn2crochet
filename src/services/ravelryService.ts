import { RavelrySearchResponse } from "../types/ravelry";

// Link to API 
const API_BASE_URL = "http://localhost:8080";

export const searchPatterns: (query?: string, page?: number) => Promise<RavelrySearchResponse> = async (query = "", page = 1) => {
    const url = `${API_BASE_URL}/patterns/search?query=${encodeURIComponent(query)}&page=${page}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch patterns");
    }

    return response.json();
}