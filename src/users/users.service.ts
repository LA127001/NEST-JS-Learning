import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            id:1, name:"Rohan", salary: 30000
        },
        {
            id:2, name:"Sohan", salary: 40000
        },
        {
            id:3, name:"Tohan", salary: 50000
        }
    ];
    getAllUsers(){
        return this.users
    }
    getUserById(id:number){
        return this.users.find((users) => users.id === id)
    }
}
