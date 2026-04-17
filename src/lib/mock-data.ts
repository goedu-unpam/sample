
export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  category: string;
  image: string;
  modulesCount: number;
  studentsCount: number;
  rating: number;
}

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@golearn.edu',
  role: 'STUDENT',
  avatar: 'https://picsum.photos/seed/alex/100/100'
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Modern Web Architecture',
    description: 'Learn how to build scalable applications using Next.js, Genkit, and Firebase.',
    teacherId: 't1',
    category: 'Computer Science',
    image: 'https://picsum.photos/seed/web/600/400',
    modulesCount: 12,
    studentsCount: 1240,
    rating: 4.8
  },
  {
    id: 'c2',
    title: 'Advanced Linear Algebra',
    description: 'A deep dive into vector spaces, inner products, and linear transformations.',
    teacherId: 't2',
    category: 'Mathematics',
    image: 'https://picsum.photos/seed/math/600/400',
    modulesCount: 8,
    studentsCount: 850,
    rating: 4.9
  },
  {
    id: 'c3',
    title: 'Cognitive Psychology 101',
    description: 'Exploring the mental processes including how people think, perceive, remember, and learn.',
    teacherId: 't1',
    category: 'Psychology',
    image: 'https://picsum.photos/seed/psy/600/400',
    modulesCount: 10,
    studentsCount: 2100,
    rating: 4.7
  }
];

export const MOCK_ASSIGNMENTS = [
  { id: 'a1', title: 'Weekly Quiz 4', course: 'Web Architecture', dueDate: '2024-05-20', status: 'PENDING' },
  { id: 'a2', title: 'Vector Space Essay', course: 'Linear Algebra', dueDate: '2024-05-22', status: 'SUBMITTED' },
  { id: 'a3', title: 'Memory Models Lab', course: 'Cognitive Psychology', dueDate: '2024-05-25', status: 'PENDING' },
];

export const MOCK_FORUM_POSTS = [
  { id: 'p1', author: 'Jamie Smith', content: 'What are the main benefits of using SSR over CSR?', date: '2 hours ago', replies: 5 },
  { id: 'p2', author: 'Professor Thompson', content: 'Important update regarding the final exam structure.', date: '5 hours ago', replies: 12 },
];
