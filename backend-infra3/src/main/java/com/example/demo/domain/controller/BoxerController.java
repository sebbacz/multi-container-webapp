package com.example.demo.domain.controller;


import com.example.demo.domain.Boxer;
import com.example.demo.repository.BoxerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
public class BoxerController {
    private final BoxerRepository repo;

    public BoxerController(BoxerRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/boxers")
    public List<Boxer> getBoxers() {
        return repo.findAll();
    }

    @PostMapping("/match")
    public Map<String, String> match(@RequestBody Map<String, Long> body) {
        Boxer b1 = repo.findById(body.get("boxer1")).orElse(null);
        Boxer b2 = repo.findById(body.get("boxer2")).orElse(null);
        if (b1 == null || b2 == null) return Map.of("error", "Invalid boxer IDs");

        int score1 = b1.getPower() + b1.getSpeed() + new Random().nextInt(20);
        int score2 = b2.getPower() + b2.getSpeed() + new Random().nextInt(20);
        String winner = score1 >= score2 ? b1.getName() : b2.getName();
        return Map.of("winner", winner);
    }
}