using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ZooApi.Models
{
    public class Animal
    {
        public int Id { get; set; }

        [Required]
        public string Nome { get; set; } = string.Empty;

        public string? Descricao { get; set; }

        [Required]
        public DateTime DataNascimento { get; set; }

        public string? Especie { get; set; }
        public string? Habitat { get; set; }
        public string? PaisOrigem { get; set; }

        public string? Imagem { get; set; }

        public ICollection<Cuidado> Cuidados { get; set; } = new List<Cuidado>();
    }
}
