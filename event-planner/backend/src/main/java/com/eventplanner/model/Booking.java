package com.eventplanner.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private String itemsJson; // simple payload of cart items
    private double totalAmount;
    private LocalDateTime createdAt;
}
