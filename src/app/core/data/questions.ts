import { Question } from '../models/question.model';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    id: 2,
    question: "Which programming language runs in a web browser?",
    options: ["C++", "Python", "JavaScript", "Java"],
    answer: "JavaScript"
  },
  {
    id: 3,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Makeup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 4,
    question: "Angular is developed by?",
    options: ["Microsoft", "Facebook", "Google", "Amazon"],
    answer: "Google"
  },
  {
    id: 5,
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  }
];
