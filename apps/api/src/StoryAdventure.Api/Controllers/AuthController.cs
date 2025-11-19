using Microsoft.AspNetCore.Mvc;

namespace StoryAdventure.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    [HttpPost("register")]
    public IActionResult Register()
    {
        return Ok(new { success = true, message = "Register endpoint - coming soon" });
    }

    [HttpPost("login")]
    public IActionResult Login()
    {
        return Ok(new { success = true, message = "Login endpoint - coming soon" });
    }

    [HttpPost("refresh")]
    public IActionResult Refresh()
    {
        return Ok(new { success = true, message = "Refresh endpoint - coming soon" });
    }

    [HttpGet("me")]
    public IActionResult GetCurrentUser()
    {
        return Ok(new { success = true, message = "Get current user endpoint - coming soon" });
    }
}
