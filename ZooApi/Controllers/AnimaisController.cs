using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZooApi.Data;
using ZooApi.Models;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace ZooApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnimaisController : ControllerBase
    {
        private readonly ZooContext _context;

        public AnimaisController(ZooContext context)
        {
            _context = context;
        }

        // GET api/Animais
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Animal>>> GetAll()
        {
            return await _context.Animals.ToListAsync();
        }

        // GET api/Animais/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<Animal>> GetById(int id)
        {
            var animal = await _context.Animals.FindAsync(id);

            if (animal == null)
                return NotFound();

            return animal;
        }

        // POST api/Animais
        [HttpPost]
        public async Task<ActionResult<Animal>> Create([FromBody] Animal animal)
        {
            if (animal == null)
                return BadRequest("Animal inválido");

            // garante que imagem nula não quebre
            animal.Imagem = animal.Imagem ?? string.Empty;

            _context.Animals.Add(animal);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = animal.Id }, animal);
        }

        // PUT api/Animais/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Animal animal)
        {
            if (id != animal.Id)
                return BadRequest();

            _context.Entry(animal).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE api/Animais/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var animal = await _context.Animals.FindAsync(id);

            if (animal == null)
                return NotFound();

            _context.Animals.Remove(animal);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // PDF =====================================================
        [HttpGet("{id}/pdf")]
        public async Task<IActionResult> GetPdf(int id)
        {
            var animal = await _context.Animals.FindAsync(id);
            if (animal == null)
                return NotFound();

            byte[] pdfBytes = GeneratePdf(animal);
            return File(pdfBytes, "application/pdf", $"animal_{id}.pdf");
        }

        private byte[] GeneratePdf(Animal animal)
        {
            var doc = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Size(PageSizes.A4);
                    page.Margin(30);

                    page.Content().Column(col =>
                    {
                        col.Item().Text("Ficha do Animal").FontSize(22).Bold();
                        col.Item().Text("");

                        if (!string.IsNullOrEmpty(animal.Imagem))
                        {
                            col.Item().Image(animal.Imagem);
                            col.Item().Text("");
                        }

                        col.Item().Text($"Nome: {animal.Nome}").FontSize(16);
                        col.Item().Text($"Espécie: {animal.Especie}");
                        col.Item().Text($"Habitat: {animal.Habitat}");
                        col.Item().Text($"País de Origem: {animal.PaisOrigem}");

                        col.Item().Text("");
                        col.Item().Text("Descrição:").Bold();
                        col.Item().Text(animal.Descricao ?? "Sem descrição");
                    });
                });
            });

            return doc.GeneratePdf();
        }
    }
}
