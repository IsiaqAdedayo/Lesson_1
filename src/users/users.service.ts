import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'John Doe', email: 'johndoe@email.com', role: 'ADMIN' },
    { id: 2, name: 'Jane Doe', email: 'janedoe@email.com', role: 'ENGINEER' },
    { id: 3, name: 'Bob Smith', email: 'bobsmith@email.com', role: 'INTERN' },
    {
      id: 4,
      name: 'Alice Johnson',
      email: 'alicejohnson@email.com',
      role: 'ADMIN',
    },
    {
      id: 5,
      name: 'Michael Brown',
      email: 'michaelbrown@email.com',
      role: 'ENGINEER',
    },
    {
      id: 6,
      name: 'Emily Davis',
      email: 'emilydavis@email.com',
      role: 'INTERN',
    },
    {
      id: 7,
      name: 'David Wilson',
      email: 'davidwilson@email.com',
      role: 'ADMIN',
    },
    {
      id: 8,
      name: 'Sarah Taylor',
      email: 'sarahtaylor@email.com',
      role: 'ENGINEER',
    },
    {
      id: 9,
      name: 'James Anderson',
      email: 'jamesanderson@email.com',
      role: 'INTERN',
    },
    {
      id: 10,
      name: 'Linda Thomas',
      email: 'lindathomas@email.com',
      role: 'ADMIN',
    },
    {
      id: 11,
      name: 'Robert Jackson',
      email: 'robertjackson@email.com',
      role: 'ENGINEER',
    },
    {
      id: 12,
      name: 'Patricia White',
      email: 'patriciawhite@email.com',
      role: 'INTERN',
    },
  ];

  findAll(role?: 'ADMIN' | 'ENGINEER' | 'INTERN') {
    if (role) {
      const filteredUsers = this.users.filter((user) => user.role === role);
      if (filteredUsers.length === 0) {
        throw new NotFoundException('User Role not found');
      }
      return filteredUsers;
    }
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newId = usersByHighestId.length > 0 ? usersByHighestId[0].id + 1 : 1;
    const newUser = {
      id: newId,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new Error('User not found');
    }

    Object.assign(user, updateUserDto);

    return user;
  }

  delete(id: number) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    this.users.splice(userIndex, 1);
    return `User with id ${id} has been deleted`;
  }
}
