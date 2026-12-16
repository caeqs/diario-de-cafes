import type { Review, CreateReviewDTO, UpdateReviewDTO } from "../tipos/review";

const API_URL = import.meta.env.VITE_API_URL;

async function request(caminho: string, opcoes: RequestInit = {}) {
  const response = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} na requisição`);
  }

  return response;
}

export async function getReviews(coffeeId: number): Promise<Review[]> {
  const response = await request(`/reviews/cafe/${coffeeId}`);
  return response.json();
}

export async function createReview(review: CreateReviewDTO): Promise<void> {
  await request("/reviews", {
    method: "POST",
    body: JSON.stringify(review),
  });
}

export async function updateReview(id: number, review: UpdateReviewDTO): Promise<void> {
  await request(`/reviews/${id}`, {
    method: "PUT",
    body: JSON.stringify(review),
  });
}

export async function deleteReview(id: number): Promise<void> {
  await request(`/reviews/${id}`, { method: "DELETE" });
}