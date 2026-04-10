// I like keeping types separate from logic
export interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
  address?: {
    city: string;
  };
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface LocalPost extends Omit<Post, 'id'> {  //through of post remove the id field and add the id field as string
  id: string;
  createdAt: string;
}

export interface ApiState {
  isLoading: boolean;
  error: string | null;
}


export interface FeatureItem {
  id: string;
  title: string;
  value: number;
  description: string;
  bgColor: string;
  textColor: string;
  icon: string;
}

export interface CardContent {
  title: string;
  subtitle: string;
  stats: {
    hours: number;
    projects: number;
    skills: number;
  };
  description: string;
}