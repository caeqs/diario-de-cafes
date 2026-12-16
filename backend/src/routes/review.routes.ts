import { Router } from "express";
import { ReviewController } from "../controllers/review.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();
const reviewController = new ReviewController();
// Rota pública: qualquer pessoa pode ver as avaliações de um café
router.get('/cafe/:coffeeId', reviewController.findByCoffee);
router.use(authMiddleware);

router.post('/', reviewController.create);
router.put('/:id', reviewController.update);
router.delete('/:id', reviewController.delete);

export { router as reviewRoutes };