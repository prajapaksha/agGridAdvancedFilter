import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  // Add other fields as needed
}

@Injectable({ providedIn: 'root' })
export class DataService {
  async fetchData(): Promise<User[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch data');
    return response.json();
  }
}
