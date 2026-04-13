export interface Subject {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  teacherExperience: string;
  icon: string;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  price: string;
  lessonsPerWeek: string;
  description: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  experience: string;
  rating: number;
  image: string;
}

export interface Message {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
  status: 'new' | 'read';
}

export interface AppData {
  subjects: Subject[];
  courses: Course[];
  teachers: Teacher[];
  contactInfo: {
    phone: string;
    address: string;
    workingHours: string;
  };
  stats: {
    students: string;
    subjects: string;
    successRate: string;
    experience: string;
  };
  heroImage: string;
  adminCredentials: {
    login: string;
    password: string;
  };
  messages: Message[];
}
