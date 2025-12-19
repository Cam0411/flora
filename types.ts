
export enum AppView {
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  AI_HUB = 'AI_HUB',
  EMOTION_AI = 'EMOTION_AI',
  DESIGNER = 'DESIGNER',
  STORES = 'STORES',
  CHECKOUT = 'CHECKOUT',
  SUCCESS = 'SUCCESS',
  QR_MEMORY = 'QR_MEMORY',
  INSIGHTS = 'INSIGHTS',
  PROFILE = 'PROFILE',
  MESSAGES = 'MESSAGES',
  SETTINGS = 'SETTINGS'
}

export interface EmotionInput {
  occasion: string;
  relationship: string;
  mood: string;
  message: string;
}

export interface FlowerSuggestion {
  name: string;
  meaning: string;
  reason: string;
  suggestedMessage: string;
  flowers: string[];
}

export interface Store {
  id: string;
  name: string;
  specialty: string;
  price: number;
  rating: number;
  distance: string;
  image: string;
}

export interface DesignState {
  name: string;
  base: string;
  wrapper: string;
  flowers: string[];
  imageUrl?: string;
  price?: number;
}
