const BASE_URL = 'http://localhost:3000';

export const fetchScholarships = async () => {
    try {
        const response = await fetch(`${BASE_URL}/scholarships`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching scholarships:', error);
        return [];
    }
};

export const loginUser = async (email, password) => {
    // Simulate API delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email && password) {
                resolve({ success: true, user: { email, name: "User" } });
            } else {
                reject(new Error("Invalid credentials"));
            }
        }, 1000);
    });
};
