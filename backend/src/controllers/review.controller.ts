import { Request, Response } from "express";
import { ReviewService } from "../services/review.service.js";
import type { AuthPayload } from "../tipos/auth-payload.js";

const reviewService = new ReviewService();

export class ReviewController{

    async create(req: Request, res: Response)
    {
        const user =
            res.locals.user as AuthPayload;

        const dados = req.body;
        const review = await reviewService.create(dados, user.id);
        res.status(201).json(review);
    }

    async delete(req: Request, res: Response)
    {
        const user =
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        await reviewService.delete(id, user.id);
        res.status(204).send();
    }

    async update(req: Request, res: Response)
    {
        const user =
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        const dados = req.body;
        const review = await reviewService.update(id, user.id, dados);
        res.status(200).json(review);
    }

  async findByCoffee(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload | undefined;
        const coffeeId = Number(req.params.coffeeId);
        const reviews = await reviewService.findByCoffee(coffeeId, user?.id ?? 0);
        res.status(200).json(reviews);
    }

}