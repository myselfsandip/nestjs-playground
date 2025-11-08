import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';
import crypto from "node:crypto";

@Injectable()
export class UserService {

    //Injecting Services from Other Module
    //Hello Module must export helloService
    //user module must import HelloModule
    constructor(private readonly helloService: HelloService) { }

    getAllUsers() {
        let i = 1;
        return [
            {
                id: i++,
                name: 'Luffy'
            },
            {
                id: i++,
                name: 'Zoro'
            },
            {
                id: i++,
                name: 'Sanji'
            },
        ]
    }

    getUserById(id: number) {
        const user = this.getAllUsers().find(user => user.id === id);
        return user;
    }

    getWelcomeMessage(userId: number) {
        const user = this.getUserById(userId);

        if (!user) {
            return 'User not found!!';
        }

        return this.helloService.getHelloWithName(user?.name);
    }

}
