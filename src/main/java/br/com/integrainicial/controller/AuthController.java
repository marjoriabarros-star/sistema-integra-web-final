/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package br.com.integrainicial.controller;

import br.com.integrainicial.entity.Usuario;
import br.com.integrainicial.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 *
 * @author Marjori Barros
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String senha = credentials.get("senha");

        Usuario usuario = authService.autenticar(email, senha);
        if (usuario != null) {
            return ResponseEntity.ok(Map.of(
                "status", "sucesso",
                "cargo", usuario.getCargo(),
                "nome", usuario.getNome(),
                "email", usuario.getEmail()
            ));
        }
        return ResponseEntity.status(401).body(Map.of("status", "erro", "mensagem", "Credenciais inválidas"));
    }
}
