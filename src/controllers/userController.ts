import { Request, Response } from "express";
import { UserService } from "../services/userService";

export class UserController {
    constructor(private userService = new UserService()) {}

    getById = (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const user = this.userService.getUser(id);
            res.json(user);
        } catch (err: any) {
            res.status(404).json({ error: err.message });
        }
    };

    getAll = (req: Request, res: Response) => {
        const users = this.userService.getUsers();
        res.json(users);
    }

    create = (req: Request, res: Response) => { 
        try {
            const { name } = req.body;
            const user = this.userService.createUser(name);

            res.status(201).json(user);
        } catch (err: any) {
            res.status(400).json({ error: err.message });
        }
    }
}