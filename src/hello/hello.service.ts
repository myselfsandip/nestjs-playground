import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
    getHello(): string {
        return "Hello Bruh!"
    }

    getHelloWithName(name: string): string {
        return `Hey ${name}!`;
    }
}
