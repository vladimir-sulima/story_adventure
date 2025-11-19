using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace StoryAdventure.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class StoriesController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(new { success = true, data = new List<object>() });
    }

    [HttpGet("{id}")]
    public IActionResult GetById(Guid id)
    {
        return Ok(new { success = true, data = new { id } });
    }

    [HttpPost]
    public IActionResult Create()
    {
        return Ok(new { success = true, message = "Create story endpoint - coming soon" });
    }

    [HttpPut("{id}")]
    public IActionResult Update(Guid id)
    {
        return Ok(new { success = true, message = "Update story endpoint - coming soon" });
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(Guid id)
    {
        return NoContent();
    }

    [HttpPost("{id}/continue")]
    public IActionResult Continue(Guid id)
    {
        return Ok(new { success = true, message = "Continue story endpoint - coming soon" });
    }
}
