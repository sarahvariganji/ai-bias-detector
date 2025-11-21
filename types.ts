import React from 'react';

export interface SectionData {
  id: string;
  title: string;
  content: string;
}

export interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  imageUrl?: string;
  className?: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface BiasAnalysisResult {
  score: number; // 0-100
  explanation: string;
  suggestions: string[];
}