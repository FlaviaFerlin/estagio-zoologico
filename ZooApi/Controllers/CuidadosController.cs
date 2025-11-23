using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZooApi.Data;
using ZooApi.Models;

namespace ZooApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]   // api/Cuidados
    public class CuidadosController : ControllerBase
    {
        private readonly ZooContext _context;

        public CuidadosController(ZooContext context)
        {
            _context = context;
        }

        // GET api/Cuidados
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Cuidado>>> GetAll()
        {
            return await _context.Cuidados.ToListAsync();
        }

        // GET api/Cuidados/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<Cuidado>> GetById(int id)
        {
            var cuidado = await _context.Cuidados.FindAsync(id);

            if (cuidado == null)
                return NotFound();

            return cuidado;
        }

        // POST api/Cuidados
        [HttpPost]
        public async Task<ActionResult<Cuidado>> Create(Cuidado cuidado)
        {
            _context.Cuidados.Add(cuidado);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = cuidado.Id }, cuidado);
        }

        // PUT api/Cuidados/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Cuidado cuidado)
        {
            if (id != cuidado.Id)
                return BadRequest();

            _context.Entry(cuidado).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE api/Cuidados/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var cuidado = await _context.Cuidados.FindAsync(id);

            if (cuidado == null)
                return NotFound();

            _context.Cuidados.Remove(cuidado);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
