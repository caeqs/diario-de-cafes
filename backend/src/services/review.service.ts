import { prisma } from "../prisma/client.js";

export class ReviewService{

    async create(dados: {coffeeId: number; nota: number; comentario: string; nomeUsuario: string;}, userId: number)
    {
        return await prisma.review.create({
            data:{
                ...dados,
                userId,
            },
        });
    }

    async delete(id: number, userId: number)
    {
        await prisma.review.delete({
            where: {
                id,
                userId
            },
        });
    }

    async update(id: number, userId: number, dados: {nota: number; comentario: string;})
    {
        return await prisma.review.update({
            where:{
                id,
                userId,
            },
            data: dados,
        });
    }

    async findByCoffee(coffeeId: number, userId: number)
    {
        const reviews = await prisma.review.findMany({
            where: {
                coffeeId
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return reviews.map((r) => ({
            ...r,
            minha: r.userId === userId,
        }));
    }

}