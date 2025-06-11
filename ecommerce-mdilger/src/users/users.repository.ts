// import { Injectable } from "@nestjs/common";
// import { User } from "./entities/users.entity";


// @Injectable()
// export class UsersRepository {
// users: User[] = [
//   {
//     id: 1,
//     email: "john.doe@example.com",
//     name: "John Doe",
//     password: "secure123",
//     address: "123 Main St",
//     phone: "555-1234",
//     country: "USA",
//     city: "New York"
//   },
//   {
//     id: 2,
//     email: "jane.smith@example.com",
//     name: "Jane Smith",
//     password: "mypassword",
//     address: "456 Elm St",
//     phone: "555-5678",
//     country: "Canada",
//     city: "Toronto"
//   },
//   {
//     id: 3,
//     email: "maria.lopez@example.com",
//     name: "Maria Lopez",
//     password: "pass1234",
//     address: "789 Oak St",
//     phone: "555-9012",
//     country: "Argentina",
//     city: "Buenos Aires"
  
//   }
// ];
//  private idCounter = Math.max(...this.users.map(u => u.id), 0) + 1;

//   getUsers(page = 1, limit = 5): User[] {
//     const start = (page - 1) * limit;
//     return this.users.slice(start, start + limit);
//   }

//   getUserById(id: number): User | undefined {
//     return this.users.find((user) => user.id === id);
//   }

//   createUser(user: Omit<User, 'id'>): number {
//     const newUser: User = {  id: this.idCounter++, ...user};
//     this.users.push(newUser);
//     return newUser.id;
//   }

//   updateUser(id: number, updatedData: Partial<Omit<User, 'id'>>): number | null {
//     const index = this.users.findIndex((user) => user.id === id);
//     if (index === -1) return null;
//     this.users[index] = { ...this.users[index], ...updatedData };
//     return id;
//   }

//   deleteUser(id: number): number | null {
//     const index = this.users.findIndex((user) => user.id === id);
//     if (index === -1) return null;
//     this.users.splice(index, 1);
//     return id;
//   }

//   findByEmail(email: string): User | undefined {
//     return this.users.find((user) => user.email === email);
//   }
// }
