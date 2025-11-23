using Microsoft.EntityFrameworkCore;
using ZooApi.Data;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// ------------------------
// Configuração do DB (SQLite)
// ------------------------
builder.Services.AddDbContext<ZooContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection") 
                      ?? "Data Source=Zoo.db"));

// ------------------------
// Configura JSON para evitar ciclos
// ------------------------
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.WriteIndented = true;
    });

// ------------------------
// CORS (liberado para dev)
// ------------------------
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// ------------------------
// Swagger
// ------------------------
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// ------------------------
// Pipeline
// ------------------------
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Se você usa HTTP (não HTTPS) no front dev, talvez prefira comentar isto
// app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseRouting();

app.MapControllers();

app.Run();
