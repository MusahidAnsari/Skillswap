const Groq = require('groq-sdk');

// Only initialize Groq if API key is provided
let groq = null;
if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
  groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
  });
}

exports.chatWithAI = async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Check if Groq is configured
    if (!groq) {
      return res.json({ 
        response: "I'm a SkillSwap assistant! While AI features are being configured, I can help you with:\n\n• Finding and booking skill sessions\n• Understanding the credit system\n• Tips for effective skill exchanges\n• Platform navigation help\n\nWhat would you like to know about SkillSwap?" 
      });
    }

    const systemPrompts = {
      profile: 'You are a professional mentor platform assistant. Help users write compelling, friendly, and professional profile bios. Keep responses under 150 words. Focus on experience and teaching style.',
      skill: 'You are a skill marketplace expert. Help users write clear, attractive skill descriptions that highlight value and expertise. Keep responses under 120 words.',
      message: 'You are a friendly negotiation assistant for a skill exchange platform. Help users write professional, warm messages for skill bartering. Keep responses under 100 words.',
      general: 'You are a helpful assistant for SkillSwap, a peer-to-peer skill exchange platform. Provide friendly, concise guidance about using the platform, finding skills, booking sessions, and maximizing skill exchanges.'
    };

    const systemPrompt = systemPrompts[context] || systemPrompts.general;

    console.log('Making Groq API call...');
    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      model: 'llama-3.1-8b-instant',
      max_tokens: 200,
      temperature: 0.7
    });

    const aiResponse = completion.choices[0].message.content;
    console.log('Groq response received:', aiResponse);

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Groq API Error:', error.message);
    
    const fallbackResponses = {
      profile: "For a great profile, highlight your expertise, teaching style, and what makes you unique. Keep it friendly and professional!",
      skill: "Describe your skill clearly, mention your experience level, and explain what learners will gain. Be specific about what you can teach!",
      message: "Keep your messages friendly and professional. Mention what you can offer and what you'd like to learn in return.",
      general: "I'm here to help with SkillSwap! You can browse skills, book sessions, earn credits by teaching, and connect with other learners. What specific help do you need?"
    };
    
    const fallback = fallbackResponses[req.body.context] || fallbackResponses.general;
    res.json({ response: fallback });
  }
};