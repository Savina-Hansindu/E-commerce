package com.sports.ecommerce.controller;

import com.sports.ecommerce.model.Review;
import com.sports.ecommerce.model.User;
import com.sports.ecommerce.model.Product;
import com.sports.ecommerce.service.ReviewService;
import com.sports.ecommerce.service.UserService;
import com.sports.ecommerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @Autowired
    private UserService userService;

    @Autowired
    private ProductService productService;

    @GetMapping("/product/{productId}")
    public List<Review> getProductReviews(@PathVariable Long productId) {
        return reviewService.getReviewsByProduct(productId);
    }

    @PostMapping("/product/{productId}")
    public Review createReview(@PathVariable Long productId, @RequestBody Review review, Authentication authentication) {
        User user = userService.findByUsername(authentication.getName()).orElseThrow();
        Product product = productService.getProductById(productId).orElseThrow();
        review.setUser(user);
        review.setProduct(product);
        return reviewService.saveReview(review);
    }
}
