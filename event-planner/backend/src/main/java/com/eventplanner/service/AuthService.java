package com.eventplanner.service;

import com.eventplanner.model.User;
import com.eventplanner.repository.UserRepository;
import com.eventplanner.security.JwtUtil;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.util.Set;
import java.util.HashSet;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public String register(User u) {
        u.setPassword(encoder.encode(u.getPassword()));
        if (u.getRoles() == null) {
            Set<String> roles = new HashSet<>();
            roles.add("USER");
            u.setRoles(roles);
        }
        userRepository.save(u);
        return jwtUtil.generateToken(u.getUsername());
    }

    public String login(String username, String rawPassword) {
        User u = userRepository.findByUsername(username).orElse(null);
        if (u == null) return null;
        if (encoder.matches(rawPassword, u.getPassword())) {
            return jwtUtil.generateToken(u.getUsername());
        }
        return null;
    }
}
