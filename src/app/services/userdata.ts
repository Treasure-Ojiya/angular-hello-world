import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface dataType {
  name: string;
  id: number;
  nigerian: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Userdata {
  // Using Services(Full implementation in app-component and  footer-component)
  users() {
    return [
      {
        personName: 'Peter',
        age: 29,
        email: 'peter@gmail.com',
      },
      {
        personName: 'Zino',
        age: 25,
        email: 'zino@gmail.com',
      },
      {
        personName: 'Levi',
        age: 30,
        email: 'levi@gmail.com',
      },
    ];
  }

  // Services working with API
  url = 'https://jsonplaceholder.typicode.com';
  constructor(private http: HttpClient) {}
  clienteles() {
    return this.http.get(`${this.url}/users`);
  }
  saveUser(user: any) {
    return this.http.post(`${this.url}/users`, user);
  }

  modelData() {
    const input: dataType = { name: 'Treasure', id: 10, nigerian: true };
    return input;
  }

  // Recap Routing and Module in Angular
}
