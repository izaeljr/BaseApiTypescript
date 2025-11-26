export class UserRepository {
    private users = [
        { id: 1, name: "Izael" },
        { id: 2, name: "Julia" },
    ];

    getAll() {
        return this.users;
    }

    getById(id: number) {
        return this.users.find(x => x.id === id) || null;
    }

    create(name: string) {
        const newUser = {
            id: this.users.length + 1,
            name,
        };

        this.users.push(newUser);
        return newUser;
    }
}