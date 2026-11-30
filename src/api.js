// Back-End URL
const API_URL = "http://localhost:4000";

async function apiRequest(endpoint, options = {}) {
    try {

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || data.error || "Erro na comunicação com o servidor"
            );
        }

        return data;

    } catch (error) {

        console.error("Erro na API:", error);

        throw error;
    }
}

const api = {

    // GET
    get: (endpoint) => {
        return apiRequest(endpoint, {
            method: "GET"
        });
    },

    // POST
    post: (endpoint, body) => {
        return apiRequest(endpoint, {
            method: "POST",
            body: JSON.stringify(body)
        });
    },

    // PUT
    put: (endpoint, body) => {
        return apiRequest(endpoint, {
            method: "PUT",
            body: JSON.stringify(body)
        });
    },

    // DELETE
    remove: (endpoint) => {
        return apiRequest(endpoint, {
            method: "DELETE"
        });
    }

};