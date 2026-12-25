
export type EventCategory =
  | 'Sport'
  | 'Culture'
  | 'Gaming'
  | 'Workshop'
  | 'Other';

export interface Event {
  id: number;
  title: string;
  description: string;
  category: EventCategory;
  date: string;
  time: string;
  location: string;
  participants: number;
  image: string;
  featured?: boolean;
}
