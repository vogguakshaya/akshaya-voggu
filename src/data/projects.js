/**
 * Featured AI & Full-Stack projects with story walkthrough metadata.
 * Add your verified `githubUrl`, `liveUrl`, or `media` items ({ type: 'image' | 'video', src, caption })
 * whenever ready.
 */
export const projects = [
  {
    id: 'hill-calories-ai',
    badge: 'Featured AI App',
    title: 'Hill Calories AI',
    subtitle: 'AI-powered food recognition and nutritional macro estimation from meal photos',
    features: [
      'AI-powered nutrition analyzer.',
      'Meal identification from uploaded images.',
      'Calories, protein, carbohydrates and fats estimation.',
      'API and webhook integration.',
      'AI vision workflows.',
    ],
    techStack: ['Vision AI', 'Webhooks', 'REST APIs', 'React', 'Node.js'],
    hashtags: ['#AI', '#ComputerVision', '#NutritionTech', '#Webhooks', '#FullStack'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      explanation:
        'Hill Calories AI simplifies daily nutrition tracking by turning meal photos into structured macronutrient breakdowns. Instead of manually searching databases for every ingredient, users upload an image and receive instant food identification paired with estimated calories, protein, carbohydrates, and fats.',
      pipeline: [
        {
          step: '01',
          title: 'Image Capture & Upload',
          detail: 'User uploads a meal photo through the web interface, validated and encoded for inference.',
        },
        {
          step: '02',
          title: 'Webhook & Vision Dispatch',
          detail: 'Backend routes the image payload via webhook integration to the multimodal AI vision workflow.',
        },
        {
          step: '03',
          title: 'Macro Extraction',
          detail: 'Vision model identifies dish components and estimates calories, protein, carbs, and fats in JSON.',
        },
        {
          step: '04',
          title: 'Structured Nutrition View',
          detail: 'Parsed response is returned to the UI as a clean, readable breakdown of nutritional metrics.',
        },
      ],
      capabilities: [
        'Automated dish and ingredient recognition directly from user-uploaded meal imagery.',
        'Structured estimation of calories, protein, carbohydrates, and dietary fats.',
        'Event-driven API and webhook orchestration connecting frontend uploads to AI vision workflows.',
        'Clean JSON normalization layer ensuring reliable UI rendering across varied meal types.',
      ],
      learned:
        'Designed resilient prompt schemas for multimodal vision outputs and learned how webhook-driven async pipelines keep image inference responsive and decoupled from the client UI.',
    },
  },
  {
    id: 'n8n-whatsapp-agent',
    badge: 'Featured AI App',
    title: 'n8n AI WhatsApp Agent',
    subtitle: 'Conversational WhatsApp productivity assistant backed by Google Sheets & memory',
    features: [
      'AI WhatsApp assistant.',
      'Natural language task management.',
      'Google Sheets integration.',
      'Timestamp handling.',
      'Persistent memory.',
      'Task creation, retrieval and updates.',
    ],
    techStack: ['n8n', 'WhatsApp API', 'LLM', 'Google Sheets', 'Agent Memory'],
    hashtags: ['#n8n', '#AgenticAI', '#WhatsAppBot', '#Automation', '#GoogleSheets'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      explanation:
        'The n8n AI WhatsApp Agent brings natural-language task management directly inside WhatsApp. Users can message reminders, query pending work, or update existing items conversationally while the agent maintains context across messages and persists structured task records in Google Sheets.',
      pipeline: [
        {
          step: '01',
          title: 'WhatsApp Webhook Trigger',
          detail: 'Incoming user messages are captured by an n8n webhook node with sender metadata.',
        },
        {
          step: '02',
          title: 'Context & Memory Recall',
          detail: 'Agent retrieves recent conversation history from persistent memory to resolve follow-ups.',
        },
        {
          step: '03',
          title: 'Intent & Timestamp Parsing',
          detail: 'LLM interprets create, read, or update intents and normalizes relative dates and timestamps.',
        },
        {
          step: '04',
          title: 'Google Sheets Sync & Reply',
          detail: 'Structured row operations execute on Google Sheets and send a confirmation reply on WhatsApp.',
        },
      ],
      capabilities: [
        'End-to-end conversational task creation, retrieval, and status updates via WhatsApp.',
        'Persistent conversational memory enabling multi-turn follow-up instructions.',
        'Deterministic timestamp normalization for deadlines, reminders, and scheduled updates.',
        'Seamless Google Sheets synchronization acting as a transparent, inspectable task store.',
      ],
      learned:
        'Gained hands-on experience orchestrating stateful AI agents in n8n, handling timezone-safe timestamps reliably, and constraining tool calls for safe spreadsheet mutations.',
    },
  },
  {
    id: 'incredible-india',
    badge: 'Featured AI App',
    title: 'Incredible India',
    subtitle: 'Intelligent travel companion with AI itinerary planning, chatbot & SOS safety alerts',
    features: [
      'AI trip planner.',
      'Safety monitoring.',
      'SOS email alerts.',
      'Travel chatbot.',
      'Destination recommendations.',
    ],
    techStack: ['React', 'LLM', 'Full Stack', 'Email Alerts', 'Travel AI'],
    hashtags: ['#TravelAI', '#SafetyTech', '#FullStack', '#Chatbot', '#IncredibleIndia'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      explanation:
        'Incredible India combines personalized AI trip planning with active traveler safety tools. Users can explore curated destination recommendations across India, chat with an AI travel assistant for day-by-day itineraries, and trigger automated SOS email alerts during emergencies.',
      pipeline: [
        {
          step: '01',
          title: 'Preference & Route Intake',
          detail: 'Travelers specify destination interests, budget, duration, and emergency contact details.',
        },
        {
          step: '02',
          title: 'AI Itinerary & Recommendations',
          detail: 'Travel AI generates tailored routes, local cultural highlights, and conversational Q&A.',
        },
        {
          step: '03',
          title: 'Safety Monitoring Layer',
          detail: 'Continuous safety check-in controls and location/status awareness stay accessible in-app.',
        },
        {
          step: '04',
          title: 'Automated SOS Email Dispatch',
          detail: 'One-tap emergency trigger immediately sends formatted SOS alert emails to registered contacts.',
        },
      ],
      capabilities: [
        'Interactive AI trip planner generating customized multi-day travel itineraries.',
        'Context-aware travel chatbot for local tips, cultural insights, and route adjustments.',
        'Integrated safety monitoring and instant SOS email alerting for traveler peace of mind.',
        'Personalized destination discovery tailored to traveler preferences.',
      ],
      learned:
        'Learned how to balance engaging conversational AI UX with dependable, low-friction safety workflows where emergency alert delivery must remain fast and reliable.',
    },
  },
  {
    id: 'privacy-proxy',
    badge: 'Featured AI App',
    title: 'PrivacyProxy',
    subtitle: 'Automated PII detection and redaction gateway for external LLM API calls',
    features: [
      'PII detection and redaction before external LLM API calls.',
      'Pattern and entity-based sensitive data masking.',
      'Safe prompt forwarding to external LLM providers.',
      'Reversible placeholder mapping for clean downstream responses.',
    ],
    techStack: ['Python', 'Cyber Security', 'LLM Gateway', 'PII Redaction', 'REST APIs'],
    hashtags: ['#CyberSecurity', '#LLMSecurity', '#Privacy', '#PII', '#AIInfrastructure'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      explanation:
        'PrivacyProxy acts as a protective middleware layer between applications and third-party Large Language Model APIs. Before any prompt leaves the local trust boundary, sensitive Personally Identifiable Information (PII) is detected, masked with structured tokens, and sanitized so external models never see raw user secrets.',
      pipeline: [
        {
          step: '01',
          title: 'Prompt Interception',
          detail: 'Client requests pass through the PrivacyProxy gateway instead of calling external LLM APIs directly.',
        },
        {
          step: '02',
          title: 'PII Detection Scan',
          detail: 'Inspection engine scans text for emails, phone numbers, identifiers, and sensitive entities.',
        },
        {
          step: '03',
          title: 'Tokenized Redaction',
          detail: 'Detected PII spans are replaced with deterministic placeholder tags before outbound transmission.',
        },
        {
          step: '04',
          title: 'Safe Forwarding & Response',
          detail: 'Sanitized prompt is forwarded to the external LLM and the response is safely returned to the caller.',
        },
      ],
      capabilities: [
        'Intercepts outbound prompts and strips sensitive PII prior to external LLM API invocation.',
        'Preserves semantic sentence structure using structured redaction tokens so LLM reasoning remains accurate.',
        'Reduces accidental data leakage across customer support, internal tooling, and AI agent pipelines.',
        'Clean proxy architecture allowing drop-in integration with existing LLM request flows.',
      ],
      learned:
        'Deepened my understanding of LLM security boundaries, practical PII sanitization strategies, and how lightweight middleware proxies enforce privacy without breaking downstream AI workflows.',
    },
  },
];
