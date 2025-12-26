import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(body: {
        email: string;
        fullName: string;
        password: string;
    }): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            fullName: string;
        };
    }>;
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        message: string;
        token: string;
        user: {
            id: number;
            email: string;
            fullName: string;
        };
    }>;
}
