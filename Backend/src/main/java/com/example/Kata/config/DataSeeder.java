package com.example.Kata.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.data.repository.CrudRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.Kata.model.Role;
import com.example.Kata.model.User;
import com.example.Kata.repository.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(PasswordEncoder passwordEncoder, UserRepository userRepository) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@dealership.com")) {
            User admin = new User();
            admin.setEmail("admin@dealership.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRole(Role.ADMIN);
            // use raw CrudRepository to avoid generic type clash between different User classes
            ((CrudRepository) userRepository).save(admin);
            System.out.println("Seeded default admin account: admin@dealership.com / Admin@123");
        }
    }
}