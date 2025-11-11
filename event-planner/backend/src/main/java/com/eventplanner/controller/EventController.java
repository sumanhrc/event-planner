package com.eventplanner.controller;

import com.eventplanner.model.Event;
import com.eventplanner.repository.EventRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*")
public class EventController {

    @Autowired
    private EventRepository repo;

    @GetMapping
    public List<Event> getAll() { return repo.findAll(); }

    @PostMapping
    public Event add(@RequestBody Event e) { return repo.save(e); }
}
