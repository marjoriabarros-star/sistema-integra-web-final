/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package br.com.integrainicial.entity;

import jakarta.persistence.*;
import lombok.Data;

/**
 *
 * @author Marjori Barros
 */
@Data
@Entity
@Table(name = "Processos")
public class Processo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_processo")
    private Long id;

    @Column(name = "descricao", nullable = false, length = 255)
    private String descricao;

    @ManyToOne
    @JoinColumn(name = "setor_id", nullable = false) 
    private Setor setor;
}
