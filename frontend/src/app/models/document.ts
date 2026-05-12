export interface Document {
    id?: number
    name: string
    description?: string
    file_url: string
    uploaded_at?: Date
}
export interface DocumentResponse {
    id: number;
    fileName: string ;
    status: string ;
    uploadDate: Date;
    userName: string ;
    
}

export interface TestStep {
  id: number;
  testOrder: number;
  description: string;
}

export interface TestCase {
  id: number;
  testId: string;
  description: string;
  steps: TestStep[];
  expectedResults: string;
  actualResults: string;
  status: string;
}

export interface UserStory {
  id?: number;
  role: string;
  feature: string;
  userStory: string;
  testCases: TestCase[];
}

export interface Sprint {
  id?: number;
  name: string;
  durationDays: number;
  stories: UserStory[];
  priority: string;
  order: number;
}

export interface DocumentResponse {
  document: any;
  sprints: Sprint[];
}