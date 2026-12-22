import { Injectable } from '@angular/core';
import { REVIEWS } from '../../data/reviews.data.js';
import { Review } from '../../models/review.model.js';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  constructor() {}

getReviews(servicioId?: number): Promise<Review[]> {
  return new Promise<Review[]>((resolve) => {
    setTimeout(() => {
      if (servicioId === undefined) {
        resolve(REVIEWS);
        return;
      }

      const delServicio = REVIEWS.filter(review => review.servicioIds?.includes(servicioId));

      // Si el servicio aún no tiene reseñas propias, mostramos las generales
      resolve(delServicio.length > 0 ? delServicio : REVIEWS);
    }, 100);
  });
}
}