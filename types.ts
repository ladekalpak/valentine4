
export interface ValentineDay {
  id: string;
  name: string;
  date: string;
  icon: string;
  description: string;
  wishTemplate: string;
}

export interface Quote {
  text: string;
  author: string;
}

export interface Advice {
  slip: {
    id: number;
    advice: string;
  };
}
