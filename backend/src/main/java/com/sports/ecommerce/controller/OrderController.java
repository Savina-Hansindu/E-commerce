package com.sports.ecommerce.controller;

import com.sports.ecommerce.model.Order;
import com.sports.ecommerce.model.User;
import com.sports.ecommerce.service.OrderService;
import com.sports.ecommerce.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private UserService userService;

    @GetMapping
    public List<Order> getUserOrders(Authentication authentication) {
        User user = userService.findByUsername(authentication.getName()).orElseThrow();
        return orderService.getOrdersByUser(user.getId());
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order, Authentication authentication) {
        User user = userService.findByUsername(authentication.getName()).orElseThrow();
        order.setUser(user);
        return orderService.saveOrder(order);
    }

    @PatchMapping("/{id}/status")
    public Order updateOrderStatus(@PathVariable Long id, @RequestParam Order.OrderStatus status) {
        return orderService.updateOrderStatus(id, status);
    }
}
