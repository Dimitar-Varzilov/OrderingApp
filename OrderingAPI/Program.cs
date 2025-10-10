using FastEndpoints;
using FastEndpoints.Swagger;
using OrderingAPI.Services.Extensions;

namespace OrderingAPI
{
    public class Program
    {
        // Define a name for the CORS policy to make it easy to reference.
        private static readonly string _myAllowSpecificOrigins = "_myAllowSpecificOrigins";

        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Configure custom services
            builder.Services.ConfigureServices(builder.Configuration);

            // Add framework services
            builder.Services.AddControllers();
            builder.Services.AddFastEndpoints();
            builder.Services.SwaggerDocument(o =>
            {
                o.DocumentSettings = s =>
                {
                    s.Title = "Order Management API";
                    s.Version = "v1";
                    s.Description = "API for managing orders using FastEndpoints.";
                };
            });

            // Add CORS services and define the policy.
            builder.Services.AddCors(options =>
            {
                options.AddPolicy(name: _myAllowSpecificOrigins,
                    policy =>
                    {
                        // Read the allowed origins from appsettings.json
                        var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>();
                        if (allowedOrigins != null && allowedOrigins.Length > 0)
                        {
                            policy.WithOrigins(allowedOrigins)
                                .AllowAnyHeader()
                                .AllowAnyMethod();
                        }
                    });
            });

            var app = builder.Build();

            // Initialize database
            await app.Services.InitializeDatabaseAsync();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseOpenApi();
                app.UseSwaggerUi(c =>
                {
                    c.DocumentTitle = "Ordering API Documentation";
                    c.DocExpansion = "list";
                });
            }

            app.UseFastEndpoints();

            app.UseHttpsRedirection();
            app.UseCors(_myAllowSpecificOrigins);
            app.UseAuthorization();

            await app.RunAsync();
        }
    }
}