// AI Response System with Psychological Frameworks
export interface AIResponse {
  message: string;
  framework: string;
  followUpQuestions?: string[];
  resources?: string[];
}

export interface UserMessage {
  content: string;
  sentiment?: 'positive' | 'negative' | 'neutral' | 'crisis';
  keywords?: string[];
}

// Sentiment Analysis (simplified)
export const analyzeSentiment = (message: string): 'positive' | 'negative' | 'neutral' | 'crisis' => {
  const lowerMessage = message.toLowerCase();
  
  // Crisis keywords
  const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'hurt myself', 'self-harm', 'die', 'death'];
  if (crisisKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return 'crisis';
  }
  
  // Negative keywords
  const negativeKeywords = ['sad', 'depressed', 'anxious', 'worried', 'stressed', 'angry', 'frustrated', 'hopeless', 'lonely', 'overwhelmed'];
  const negativeCount = negativeKeywords.filter(keyword => lowerMessage.includes(keyword)).length;
  
  // Positive keywords
  const positiveKeywords = ['happy', 'good', 'great', 'excited', 'grateful', 'thankful', 'better', 'improving', 'positive'];
  const positiveCount = positiveKeywords.filter(keyword => lowerMessage.includes(keyword)).length;
  
  if (negativeCount > positiveCount) return 'negative';
  if (positiveCount > negativeCount) return 'positive';
  return 'neutral';
};

// Extract keywords for context
export const extractKeywords = (message: string): string[] => {
  const keywords = [
    'anxiety', 'depression', 'stress', 'work', 'relationship', 'family', 'sleep', 
    'panic', 'fear', 'worry', 'anger', 'grief', 'trauma', 'addiction', 'self-esteem',
    'confidence', 'motivation', 'goals', 'therapy', 'medication', 'exercise'
  ];
  
  return keywords.filter(keyword => 
    message.toLowerCase().includes(keyword)
  );
};

// CBT-based responses
const cbtResponses = {
  anxiety: [
    "I understand you're feeling anxious. Let's try to identify the specific thoughts that might be contributing to this feeling. What thoughts are going through your mind right now?",
    "Anxiety often stems from our thoughts about future events. Can you tell me what you're worried might happen? Let's examine if these thoughts are realistic or if there might be other ways to look at the situation.",
    "When we're anxious, our minds often jump to worst-case scenarios. Let's practice some grounding techniques. Can you name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste?"
  ],
  depression: [
    "I hear that you're going through a difficult time. Depression can make everything feel overwhelming. Let's start small - can you think of one tiny thing you accomplished today, no matter how small?",
    "Depression often involves negative thought patterns about ourselves, our future, and the world. What thoughts have been most prominent for you lately? Let's examine these together.",
    "When we're depressed, activities we used to enjoy can feel impossible. What's one activity that used to bring you joy? We don't need to do it right now, just remembering it is a start."
  ],
  stress: [
    "Stress can feel overwhelming, but it's often manageable when we break it down. What are the main sources of stress in your life right now? Let's prioritize them together.",
    "I notice you're feeling stressed. Let's try a quick stress-reduction technique. Take a deep breath in for 4 counts, hold for 4, and exhale for 6. How does that feel?",
    "Stress often comes from feeling like we have too much to handle. What's one thing on your plate that you could delegate, postpone, or eliminate entirely?"
  ]
};

// DBT-based responses
const dbtResponses = {
  emotional: [
    "I can see you're experiencing intense emotions right now. Let's use the STOP technique: Stop what you're doing, Take a breath, Observe what you're feeling, and Proceed mindfully. What emotion are you feeling most strongly?",
    "Strong emotions can feel overwhelming. Let's practice the TIPP technique to help regulate: Temperature (splash cold water on your face), Intense exercise (do jumping jacks), Paced breathing, or Paired muscle relaxation. Which feels most accessible right now?",
    "Emotions are like waves - they rise, peak, and fall. This feeling, however intense, will pass. Can you describe the physical sensations you're experiencing with this emotion?"
  ],
  interpersonal: [
    "Relationships can be challenging. Let's use the DEAR MAN technique for effective communication: Describe the situation, Express your feelings, Assert your needs, Reinforce the benefits, stay Mindful, Appear confident, and Negotiate. What situation would you like to address?",
    "It sounds like you're having difficulty in a relationship. Let's explore what you can control in this situation versus what you cannot. What aspects of this relationship dynamic are within your influence?"
  ]
};

// Mindfulness-based responses
const mindfulnessResponses = [
  "Let's take a moment to ground ourselves in the present. Notice your breathing without trying to change it. What do you observe about your breath right now?",
  "Mindfulness teaches us to observe our thoughts without judgment. Imagine your thoughts as clouds passing through the sky of your mind. What 'clouds' do you notice right now?",
  "Sometimes we get caught up in our thoughts and feelings. Let's practice the 'noting' technique - simply notice what you're experiencing and gently say 'thinking' or 'feeling' to acknowledge it without getting caught up in it."
];

// ACT-based responses
const actResponses = [
  "I hear you're struggling with difficult thoughts and feelings. In Acceptance and Commitment Therapy, we learn that the goal isn't to eliminate these experiences, but to have a different relationship with them. What would it mean to you to carry these feelings more lightly?",
  "Let's explore your values - what matters most to you in life? When we're struggling, connecting with our values can help guide our actions even when we don't feel motivated.",
  "Sometimes we get 'hooked' by our thoughts and feelings. Let's practice some cognitive defusion - instead of 'I am anxious,' try 'I'm having the thought that I'm anxious.' How does that shift feel?"
];

// Crisis intervention responses
const crisisResponses = [
  "I'm very concerned about what you've shared. Your safety is the most important thing right now. Please reach out to a crisis helpline immediately: National Suicide Prevention Lifeline at 988, or text HOME to 741741. Are you in a safe place right now?",
  "Thank you for trusting me with these difficult feelings. These thoughts can be overwhelming, but help is available. Please contact emergency services (911) or go to your nearest emergency room. You don't have to go through this alone.",
  "I want you to know that these feelings, while overwhelming now, can change with proper support. Please reach out to a mental health professional or crisis counselor immediately. Is there someone you trust who can be with you right now?"
];

// Generate AI response based on user input
export const generateAIResponse = (userMessage: UserMessage): AIResponse => {
  const sentiment = userMessage.sentiment || analyzeSentiment(userMessage.content);
  const keywords = userMessage.keywords || extractKeywords(userMessage.content);
  
  // Crisis intervention takes priority
  if (sentiment === 'crisis') {
    return {
      message: crisisResponses[Math.floor(Math.random() * crisisResponses.length)],
      framework: 'Crisis Intervention',
      resources: [
        'National Suicide Prevention Lifeline: 988',
        'Crisis Text Line: Text HOME to 741741',
        'Emergency Services: 911'
      ]
    };
  }
  
  // Determine primary concern
  let primaryConcern = 'general';
  if (keywords.includes('anxiety') || keywords.includes('panic') || keywords.includes('worry')) {
    primaryConcern = 'anxiety';
  } else if (keywords.includes('depression') || keywords.includes('sad') || keywords.includes('hopeless')) {
    primaryConcern = 'depression';
  } else if (keywords.includes('stress') || keywords.includes('overwhelmed')) {
    primaryConcern = 'stress';
  } else if (keywords.includes('relationship') || keywords.includes('family')) {
    primaryConcern = 'interpersonal';
  }
  
  // Select framework and response
  let response: AIResponse;
  
  if (primaryConcern === 'anxiety' || primaryConcern === 'depression' || primaryConcern === 'stress') {
    const responses = cbtResponses[primaryConcern as keyof typeof cbtResponses];
    response = {
      message: responses[Math.floor(Math.random() * responses.length)],
      framework: 'Cognitive Behavioral Therapy (CBT)',
      followUpQuestions: [
        "What thoughts are going through your mind about this situation?",
        "How would you rate the intensity of this feeling on a scale of 1-10?",
        "What evidence do you have for and against this thought?"
      ]
    };
  } else if (primaryConcern === 'interpersonal' || sentiment === 'negative') {
    const responses = primaryConcern === 'interpersonal' ? 
      dbtResponses.interpersonal : 
      dbtResponses.emotional;
    response = {
      message: responses[Math.floor(Math.random() * responses.length)],
      framework: 'Dialectical Behavior Therapy (DBT)',
      followUpQuestions: [
        "What emotion are you feeling most strongly right now?",
        "What would be most helpful for you in this moment?",
        "How can you practice self-compassion right now?"
      ]
    };
  } else if (sentiment === 'positive') {
    response = {
      message: "I'm glad to hear you're feeling positive! It's wonderful when we can recognize and appreciate good moments. What's contributing to these positive feelings? How can we build on this momentum?",
      framework: 'Positive Psychology',
      followUpQuestions: [
        "What specific things are going well for you right now?",
        "How can you maintain or build on these positive feelings?",
        "What are you most grateful for today?"
      ]
    };
  } else {
    // Default to mindfulness-based approach
    response = {
      message: mindfulnessResponses[Math.floor(Math.random() * mindfulnessResponses.length)],
      framework: 'Mindfulness-Based Intervention',
      followUpQuestions: [
        "What are you noticing in your body right now?",
        "What thoughts are present for you in this moment?",
        "How can you be kind to yourself right now?"
      ]
    };
  }
  
  // Add resources based on keywords
  if (keywords.includes('sleep')) {
    response.resources = [
      'Sleep hygiene tips: consistent bedtime, cool room, no screens before bed',
      'Relaxation techniques: progressive muscle relaxation, deep breathing'
    ];
  } else if (keywords.includes('work')) {
    response.resources = [
      'Work-life balance strategies',
      'Time management techniques',
      'Stress reduction at work'
    ];
  }
  
  return response;
};

// Conversation starters for different moods
export const conversationStarters = {
  morning: [
    "Good morning! How are you feeling as you start your day?",
    "What's one thing you're looking forward to today?",
    "How did you sleep last night? Sometimes our sleep affects how we feel during the day."
  ],
  evening: [
    "How was your day today? What stood out to you?",
    "What's one thing you accomplished today, no matter how small?",
    "As you wind down, what's on your mind?"
  ],
  general: [
    "I'm here to listen and support you. What's on your mind today?",
    "How are you feeling right now? Take your time to think about it.",
    "What would be most helpful for you to talk about today?"
  ]
};

// Follow-up responses based on user engagement
export const generateFollowUp = (userEngagement: 'high' | 'medium' | 'low'): string => {
  const highEngagement = [
    "I appreciate you sharing so openly with me. Your willingness to explore these feelings shows real strength.",
    "You're doing important work by reflecting on these experiences. What else would you like to explore?",
    "I can see you're really thinking deeply about this. That kind of self-awareness is valuable."
  ];
  
  const mediumEngagement = [
    "I hear you. Sometimes it takes time to process our thoughts and feelings.",
    "That's a good start. Would you like to explore this further, or is there something else on your mind?",
    "Thank you for sharing that with me. How does it feel to put that into words?"
  ];
  
  const lowEngagement = [
    "I understand that talking about difficult things can be hard. I'm here when you're ready.",
    "Sometimes it's okay to just sit with our feelings without having to analyze them. You're not alone.",
    "There's no pressure to share more than you're comfortable with. What feels right for you right now?"
  ];
  
  switch (userEngagement) {
    case 'high':
      return highEngagement[Math.floor(Math.random() * highEngagement.length)];
    case 'medium':
      return mediumEngagement[Math.floor(Math.random() * mediumEngagement.length)];
    case 'low':
      return lowEngagement[Math.floor(Math.random() * lowEngagement.length)];
    default:
      return "I'm here to support you in whatever way feels most helpful.";
  }
};