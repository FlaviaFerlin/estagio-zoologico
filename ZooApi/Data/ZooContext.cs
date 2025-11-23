using Microsoft.EntityFrameworkCore;
using ZooApi.Models;

namespace ZooApi.Data
{
    public class ZooContext : DbContext
    {
        public ZooContext(DbContextOptions<ZooContext> options)
            : base(options)
        {
        }

        public DbSet<Animal> Animals { get; set; } = null!;
        public DbSet<Cuidado> Cuidados { get; set; } = null!;

    }
}
