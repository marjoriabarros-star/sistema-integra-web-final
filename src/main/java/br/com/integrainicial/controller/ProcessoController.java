/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package br.com.integrainicial.controller;

import br.com.integrainicial.entity.Processo;
import br.com.integrainicial.service.ProcessoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 *
 * @author Marjori Barros
 */
@RestController
@RequestMapping("/api/processos")
public class ProcessoController {

    @Autowired
    private ProcessoService processoService; // Injeção de dependência do serviço

    // ✅ LISTAR TODOS OS PROCESSOS
    // Endpoint: GET /api/processos
    @GetMapping
    public ResponseEntity<List<Processo>> listarTodos() {
        List<Processo> processos = processoService.listarTodos();
        return ResponseEntity.ok(processos); // Retorna status 200 + lista JSON
    }

    // ✅ BUSCAR PROCESSO POR ID
    // Endpoint: GET /api/processos/1
    @GetMapping("/{id}")
    public ResponseEntity<Processo> buscarPorId(@PathVariable Long id) {
        Processo processo = processoService.buscarPorId(id);
        if (processo != null) {
            return ResponseEntity.ok(processo);
        } else {
            return ResponseEntity.notFound().build(); // Retorna status 404 se não achar
        }
    }

    // ✅ CRIAR NOVO PROCESSO
    // Endpoint: POST /api/processos
    // O JSON enviado no body será convertido automaticamente para o objeto Processo
    @PostMapping
    public ResponseEntity<Processo> criar(@RequestBody Processo novoProcesso) {
        // Salva no banco e retorna o objeto com o ID gerado
        Processo processoSalvo = processoService.salvar(novoProcesso);
        return ResponseEntity.status(HttpStatus.CREATED).body(processoSalvo); // Retorna status 201
    }

    // ✅ ATUALIZAR PROCESSO EXISTENTE
    // Endpoint: PUT /api/processos/1
    @PutMapping("/{id}")
    public ResponseEntity<Processo> atualizar(@PathVariable Long id, @RequestBody Processo processoAtualizado) {
        Processo processoExistente = processoService.buscarPorId(id);
        
        if (processoExistente != null) {
            // Mantém o ID original e atualiza os dados
            processoAtualizado.setId(id);
            Processo atualizado = processoService.salvar(processoAtualizado);
            return ResponseEntity.ok(atualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ DELETAR PROCESSO
    // Endpoint: DELETE /api/processos/1
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        Processo processo = processoService.buscarPorId(id);
        if (processo != null) {
            processoService.deletar(id);
            return ResponseEntity.noContent().build(); // Retorna status 204 (sem conteúdo)
        }
        return ResponseEntity.notFound().build();
    }
}
