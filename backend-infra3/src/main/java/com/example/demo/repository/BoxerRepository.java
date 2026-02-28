package com.example.demo.repository;

import com.example.demo.domain.Boxer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BoxerRepository extends JpaRepository<Boxer,Long> {
}
