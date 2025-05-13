export interface Question {
  question: string;
  options: Option[];
  correctOption: string;
  selectedOption?: Option;
}

export interface Option {
  id: string;
  value: string;
}
