export interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation?: string
}

export interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  passingScore: number
}

export const COURSES: Course[] = [
  {
    id: 'webdev-101',
    title: 'Full Stack Web Development',
    description: 'Master HTML, CSS, JavaScript, React, Node.js and databases.',
    duration: '6 months',
    level: 'Beginner to Intermediate',
    passingScore: 60,
  },
  {
    id: 'ds-201',
    title: 'Data Science & Machine Learning',
    description: 'Python, statistics, ML algorithms, and real-world projects.',
    duration: '8 months',
    level: 'Intermediate',
    passingScore: 65,
  },
  {
    id: 'ui-301',
    title: 'UI/UX Design Bootcamp',
    description: 'Figma, design systems, user research, and prototyping.',
    duration: '4 months',
    level: 'All levels',
    passingScore: 55,
  },
]

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'High Transfer Markup Language',
      'HyperText Making Language',
      'Highly Typed Machine Learning',
    ],
    correct: 0,
    explanation: 'HTML stands for HyperText Markup Language — the standard language for creating web pages.',
  },
  {
    id: 2,
    question: 'Which of the following is NOT a JavaScript data type?',
    options: ['String', 'Boolean', 'Float', 'Undefined'],
    correct: 2,
    explanation: 'JavaScript does not have a "Float" type. Numbers (integers and decimals) are all of type "number".',
  },
  {
    id: 3,
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correct: 1,
    explanation: 'Binary search has O(log n) complexity — it halves the search space with each step.',
  },
  {
    id: 4,
    question: 'In CSS, which property is used to change the text color?',
    options: ['font-color', 'text-color', 'color', 'foreground'],
    correct: 2,
    explanation: 'The "color" property in CSS sets the foreground color of text.',
  },
  {
    id: 5,
    question: 'What does "API" stand for?',
    options: [
      'Application Programming Interface',
      'Automated Program Integration',
      'Advanced Protocol Interface',
      'Application Protocol Interaction',
    ],
    correct: 0,
    explanation: 'API stands for Application Programming Interface — a way for applications to communicate with each other.',
  },
  {
    id: 6,
    question: 'Which HTTP method is typically used to retrieve data?',
    options: ['POST', 'PUT', 'GET', 'DELETE'],
    correct: 2,
    explanation: 'GET is the HTTP method used for reading/retrieving data without modifying it.',
  },
  {
    id: 7,
    question: 'What is a "component" in React?',
    options: [
      'A CSS stylesheet',
      'A reusable piece of UI logic and markup',
      'A database schema',
      'A server-side function',
    ],
    correct: 1,
    explanation: 'In React, a component is a reusable, self-contained piece of UI that can accept props and manage state.',
  },
  {
    id: 8,
    question: 'Which of these is a version control system?',
    options: ['Docker', 'Git', 'npm', 'Webpack'],
    correct: 1,
    explanation: 'Git is a distributed version control system for tracking changes in source code.',
  },
  {
    id: 9,
    question: 'What does SQL stand for?',
    options: [
      'Structured Query Language',
      'Simple Question Language',
      'System Query Logic',
      'Sequential Queue Language',
    ],
    correct: 0,
    explanation: 'SQL stands for Structured Query Language — used to communicate with relational databases.',
  },
  {
    id: 10,
    question: 'In programming, what is "recursion"?',
    options: [
      'A loop that runs forever',
      'A function that calls itself',
      'A type of variable',
      'A database query pattern',
    ],
    correct: 1,
    explanation: 'Recursion is when a function calls itself (directly or indirectly) to solve a problem by breaking it into smaller subproblems.',
  },
]
