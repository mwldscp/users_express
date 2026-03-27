import { Router, Request, Response } from "express";
import { Movie } from "../models/movie";

export const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const { search, year } = req.query;
    const query: any = {};
    if (search){
      query.title = {$regex: search, $options: "i"}
    }
    if(year){
      query.year = Number(year)
    }
    const movies = await Movie.find(query);
    res.json(movies);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }

    res.json(movie);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }
    res.json(movie);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }
    res.json({ message: `The Movie ${movie.title} was deleted` });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      overwrite: true,
    });
    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }
    res.json(movie);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});
