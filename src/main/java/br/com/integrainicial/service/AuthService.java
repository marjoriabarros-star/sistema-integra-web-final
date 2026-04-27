/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package br.com.integrainicial.service;

import br.com.integrainicial.entity.Usuario;
import br.com.integrainicial.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

/**
 *
 * @author Marjori Barros
 */
@Service
public class AuthService {
    private final UsuarioRepository usuarioRepo;

    public AuthService(UsuarioRepository usuarioRepo) {
        this.usuarioRepo = usuarioRepo;
    }

    public Usuario autenticar(String email, String senha) {
        Optional<Usuario> opt = usuarioRepo.findByEmailAndSenha(email, senha);
        return opt.orElse(null);
    }
}
