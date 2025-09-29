export interface Job {
  id: string;
  title: string;
  department?: string;
  location: string;
  vacancy: number;
  experience: string;
  description: string;
  skills: string[];
  applyLink: string;
}
