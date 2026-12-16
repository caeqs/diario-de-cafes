import { prisma } from "../prisma/client.js";

export class ReviewService{

    async create(dados: {coffeeId: number; nota: number; comentario: string; nomeUsuario: string;}, userId: number)
    {
        // se o café ainda não está no nosso banco, busca na API e salva
        const existe = await prisma.coffee.findUnique({
            where: { apiId: dados.coffeeId },
        });

        if(!existe)
        {
            const resposta = await fetch("https://api.sampleapis.com/coffee/hot/" + dados.coffeeId);
            const cafe = await resposta.json();

            if(!cafe.title)
            {
                throw new Error("Café não encontrado");
            }

            await prisma.coffee.upsert({
                where: { apiId: dados.coffeeId },
                update: {},
                create: {
                    apiId: dados.coffeeId,
                    title: cafe.title,
                    description: cafe.description,
                    ingredients: cafe.ingredients.join(", "),
                    image: cafe.image,
                },
            });
        }

        return await prisma.review.create({
            data:{
                coffeeId: dados.coffeeId,
                nota: dados.nota,
                comentario: dados.comentario,
                nomeUsuario: dados.nomeUsuario,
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