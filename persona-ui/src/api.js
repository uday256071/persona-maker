const API_URL = 'http://localhost:3001/chat';

/**
 * Gets the AI response from the backend server.
 * @param {Array<object>} messages The conversation history.
 * @returns {Promise<string>} The response from the AI persona.
 */
export const getAiResponse = async (messages) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }), // Send the entire messages array
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'An unknown error occurred.');
    }

    const data = await response.json();
    return data.response;

  } catch (error) {
    console.error("Failed to fetch AI response:", error);
    return "Sorry, I couldn't connect to the server. Please make sure the backend is running.";
  }
};