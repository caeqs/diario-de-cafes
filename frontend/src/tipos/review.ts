export interface Review {
    id: number;
    coffeeId: number;
    nota: number;
    comentario: string;
    nomeUsuario: string;
    createdAt: string;
    minha: boolean;
}

export interface CreateReviewDTO {
    coffeeId: number;
    nota: number;
    comentario: string;
    nomeUsuario: string;
}

export interface UpdateReviewDTO {
    nota?: number;
    comentario?: string;
}