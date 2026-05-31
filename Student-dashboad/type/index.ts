export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export interface UserData {
  name: string;
  streak: number;
  joinDate: string;
}