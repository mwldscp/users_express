import { Router, Request, Response } from "express";
import {User} from "../models/user.ts";

export const routerUser = Router();

routerUser.get("/", async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

routerUser.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

routerUser.post("/", async (req: Request, res: Response) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

routerUser.patch("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

routerUser.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.json({ message: `${user.name} was deleted from list of users` });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

routerUser.put("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      overwrite: true,
    });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});
