using System;
using System.ComponentModel.DataAnnotations;

namespace ZooApi.Models
{
    public class Cuidado
    {
        public int Id { get; set; }

        [Required]
        public string Nome { get; set; } = string.Empty;

        public string? Descricao { get; set; }

        [Required]
        public string Frequencia { get; set; } = string.Empty;

        [Required]
        public DateTime Data { get; set; }

        [Required]
        public int AnimalId { get; set; }

        public Animal? Animal { get; set; }
    }
}
