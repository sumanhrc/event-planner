package com.eventplanner.controller;

import com.eventplanner.model.Booking;
import com.eventplanner.repository.BookingRepository;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingRepository repo;

    @PostMapping("/create")
    public Booking create(@RequestBody Booking b) {
        b.setCreatedAt(LocalDateTime.now());
        return repo.save(b);
    }

    @GetMapping
    public List<Booking> all() { return repo.findAll(); }
}
