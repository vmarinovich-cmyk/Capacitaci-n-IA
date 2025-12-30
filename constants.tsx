
import React from 'react';
import { TrainingPlan } from './types';

export const TRAINING_PLAN: TrainingPlan = {
  name: "Capacitaciones en el Hacer",
  objective: "Adoptar herramientas de IA para automatizar y optimizar tareas del día a día, impulsando eficiencia e innovación en cada rol.",
  duration: "Enero - Marzo 2026",
  methodology: "Presencial (Oficinas fyo)",
  trainer: "Matías Solinas (externo)",
  sessions: {
    technical: "Charla técnica: 2,5 hs",
    practical: "Práctica: 2 hs caso específico"
  },
  steps: {
    form: "https://v0-ia-training-app.vercel.app/",
    deadline: "07/01/2026",
    appointment: "Recibirás la cita correspondiente en tu calendario con el día y horario asignado."
  }
};

export const COLORS = {
  primary: '#22d3ee',
  secondary: '#a855f7',
  accent: '#10b981',
  bg: '#050811',
  dark: '#0f172a'
};
