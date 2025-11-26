import { UserRepository } from "../repositories/userRepository";

export class UserService {
    constructor(private repo = new UserRepository()) {}

    getUsers() {
        return this.repo.getAll();
    }

    getUser(id: number) {
        const user = this.repo.getById(id);

        if (!user){
            throw new Error("User not found");
        }

        return user;
    }

    createUser(name: string) {
        if (name.length < 3) {
            throw new Error("Name must have at least 3 characters");
        }

        return this.repo.create(name);
    }
}