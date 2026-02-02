/**
 * Knowledgebase Data for asoloa.com Chatbot
 * 
 * This file contains the knowledgebase content that the chatbot uses to answer questions.
 * The structure is designed to be keyword-searchable and filterable.
 * 
 * @author Solomon Abejo
 * @version 1.0.0
 */

// Greeting message on chatbot open
const GREETING_MESSAGE = "👋 Hi! I am AI AMBot (About Me Bot), Sol's work AI assistant. I can answer questions about Sol's experience, skills, projects, and background.";

// Sample questions to suggest on first open
const SAMPLE_QUESTIONS = [
  "What are some personal projects Sol has worked on?",
  "What technologies did Sol work on recently?",
  "What certifications does Sol have?",
];

// Main knowledgebase structure
const kbData = {
  about: {
    name: "...",
    nickname: "...",
    title: "...",
    location: "...",
    summary: "..."
  },
  portfolio: [
    {
      title: "...",
      description: "...",
      link: "https://github.com/...",
      keywords: ["cli", "git", "openai", "python", "automation", "commits", "project"]
    },
    {
      title: "...",
      description: "...",
      link: "...",
      keywords: ["website", "serverless", "aws", "terraform", "github", "ansible", "project"]
    },
    {
      title: "...",
      description: "...",
      link: "...",
      keywords: ["terraform", "iac", "infrastructure", "aws", "cloud", "project"]
    }
  ],
  services: [
    {
      name: "Infra Automation",
      description: "...",
      keywords: ["ansible", "terraform", "automation", "infrastructure", "devops", "service"]
    },
    {
      name: "Scripting",
      description: "...",
      keywords: ["bash", "vba", "scripting", "automation", "tools", "service"]
    },
    {
      name: "DevOps Practices",
      description: "...",
      keywords: ["devops", "cicd", "github", "actions", "pipeline", "service"]
    },
    {
      name: "Documentation & Knowledge Sharing",
      description: "...",
      keywords: ["documentation", "knowledge", "training", "onboarding", "service"]
    }
  ],
  technologies: {
    tools: ['Amazon API Gateway', 'Amazon CloudFront', 'Amazon CloudWatch', 'Amazon DynamoDB', '...'],
    keywords: ["technology", "technologies", "tools", "skills", "stack", "tech"]
  },
  certifications: [
    {
      certification: 'Microsoft Azure Fundamentals',
      period: 'SEP 2024',
      credential: '...',
      keywords: ["azure", "microsoft", "cloud", "certification", "cert"]
    },
    {
      certification: 'AWS Certified Solutions Architect - Associate',
      period: 'DEC 2019 - DEC 2022',
      credential: '...',
      keywords: ["aws", "architect", "cloud", "certification", "cert"]
    },
    {
      certification: 'AWS Certified Cloud Practitioner',
      period: '...',
      credential: '...',
      keywords: ["aws", "cloud", "practitioner", "certification", "cert"]
    }
  ],
  education: [
    {
      school: '...',
      location: '...',
      degree: '...',
      period: '...',
      keywords: ["education", "university", "degree", "college", "school"]
    }
  ],
  experiences: [
    {
      company: '...',
      location: '...',
      position: '...',
      period: '...',
      description: [
        '...',
        '...',
        '...'
      ],
      tools: 'Ansible, Linux, Git, Bash, RegEx, Excel VBA, PowerShell, OpenStack, OpenShift',
      keywords: ["current", "present", "job", "work", "experience", "ansible", "lead", "award"]
    },
    {
      company: '...',
      location: '...',
      position: '...',
      period: 'APR 2021 - DEC 2021',
      description: [
        '...',
        '...',
      ],
      tools: '...',
      keywords: ["devops", "job", "work", "experience", "asterisk", "call center"]
    }
  ]
};
