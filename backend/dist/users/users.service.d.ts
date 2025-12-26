import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    login(email: string, password: string): Promise<{
        message: string;
        token: string;
        user: {
            id: number;
            email: string;
            fullName: string;
        };
    }>;
    register(email: string, fullName: string, password: string): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            fullName: string;
        };
    }>;
}
