async function detectAIText(textToCheck) {
  const apiKey = process.env.SAPLING_API_KEY; // Store keys securely on the backend

  const response = await fetch('https://api.sapling.ai/api/v1/aidetect', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: textToCheck,
      sent_scores: true, // Returns sentence-by-sentence AI probability
    }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();
  // data.score ranges from 0 (likely human) to 1 (likely AI)
  console.log(`Overall AI Probability: ${(data.score * 100).toFixed(2)}%`);
  return data;
}

// Example usage (send at least 150-300 characters for accuracy)
detectAIText("Your sample text goes here...");
