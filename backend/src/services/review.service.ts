import { prisma } from "../prisma/client.js";


interface CafeApiResponse {
    title?: string;
    description?: string;
    ingredients?: string[];
    image?: string;
}

export class ReviewService {

    async create(dados: { coffeeId: number; nota: number; comentario: string; nomeUsuario: string; }, userId: number)
    {
        // 1. Procura o café pelo apiId (ID da API externa)
        let cafeNoBanco = await prisma.coffee.findUnique({
            where: { apiId: dados.coffeeId },
        });

        // 2. Se ainda não existe no SQLite, busca na API e salva
        if (!cafeNoBanco)
        {
            const resposta = await fetch("https://api.sampleapis.com/coffee/hot/" + dados.coffeeId);
            const cafe = await resposta.json() as CafeApiResponse;

            if (!cafe.title)
            {
                throw new Error("Café não encontrado");
            }

            cafeNoBanco = await prisma.coffee.upsert({
                where: { apiId: dados.coffeeId },
                update: {},
                create: {
                    apiId: dados.coffeeId,
                    title: cafe.title,
                    description: cafe.description || "",
                    ingredients: Array.isArray(cafe.ingredients) ? cafe.ingredients.join(", ") : "",
                    image: cafe.image || "",
                },
            });
        }

        // 3. Usa o cafeNoBanco.id (ID interno do SQLite) para satisfazer a Foreign Key
        return await prisma.review.create({
            data: {
                coffeeId: cafeNoBanco.id,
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

    async update(id: number, userId: number, dados: { nota: number; comentario: string; })
    {
        return await prisma.review.update({
            where: {
                id,
                userId,
            },
            data: dados,
        });
    }

    async findByCoffee(apiCoffeeId: number, userId: number)
    {
        // Busca o café no banco pelo apiId que veio da URL do front-end
        const cafeNoBanco = await prisma.coffee.findUnique({
            where: { apiId: apiCoffeeId },
        });

        // Se ninguém avaliou esse café ainda, ele não está no banco -> retorna lista vazia
        if (!cafeNoBanco) {
            return [];
        }

        const reviews = await prisma.review.findMany({
            where: {
                coffeeId: cafeNoBanco.id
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