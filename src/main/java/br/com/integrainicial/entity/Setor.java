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
@Table(name = "Setores")
public class Setor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_setor")
    private Long id;

    @Column(name = "nome_setor", nullable = false, length = 100)
    private String nomeSetor;
}
