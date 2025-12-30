
import React from 'react';

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  icon?: string;
}

export interface TrainingPlan {
  name: string;
  objective: string;
  duration: string;
  methodology: string;
  trainer: string;
  sessions: {
    technical: string;
    practical: string;
  };
  steps: {
    form: string;
    deadline: string;
    appointment: string;
  };
}

// Added Message interface for AIAssistant
export interface Message {
  role: 'user' | 'model';
  text: string;
}
