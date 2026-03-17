import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController { 
 constructor (private readonly userlist:UsersService){}
   @Get()
    getUsers(){
        return this.userlist.getAllUsers();
    }
    @Get(':id')
    getUserID(@Param('id') id:string){
        return this.userlist.getUserById(Number(id))
    }
}
