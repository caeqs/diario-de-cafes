import { Request, Response } from "express";
import { ReviewService } from "../services/review.service.js";
import { AuthPayload } from "../tipos/auth-payload.js";

const reviewService = new ReviewService();

export class ReviewController{

    async create(req: Request,res: Response)
    {

        const user =
            res.locals.user as AuthPayload;

        const dados = req.body;
        await reviewService.create(dados,user.id);
        res.status(200).send();
    }

    async delete(req: Request, res: Response)
    {
           const user =
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        await reviewService.delete(id,user.id);
        res.status(200).send();
    }

    async update(req:Request, res:Response)
    {

        const user =
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        const dados = req.body;
        await reviewService.update(id,user.id,dados);
        res.status(200).send();
    }

    async findAll(req:Request, res:Response)
    {
        const user =
            res.locals.user as AuthPayload;

        const reviews = await reviewService.findAll(user.id);
        res.status(200).json(reviews);
    }

    async findById(req:Request, res:Response)
    {
        
        const user =
            res.locals.user as AuthPayload;
        const id = Number(req.params.id);
        const review = await reviewService.findById(id,user.id);
        res.status(200).json(review);
    }


    async findByCoffee(req: Request, res: Response)
    {
        const user =
            res.locals.user as AuthPayload;

        const apiId = Number(req.params.apiId);
        const reviews = await reviewService.findByCoffeeApiId(apiId, user.id);
        res.status(200).json(reviews);
    }

}