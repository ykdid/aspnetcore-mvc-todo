using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApp.Data;
using TodoApp.Models;

namespace TodoApp.Controllers
{
    public class TodoController : Controller
    {
        private readonly ApplicationDbContext _context;

        public TodoController(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            var todos = await _context.TodoItems.OrderByDescending(t => t.CreatedAt).ToListAsync();
            return View(todos);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TodoItem todo)
        {
            if (string.IsNullOrWhiteSpace(todo.Title))
            {
                return BadRequest(new { message = "Title is required" });
            }

            todo.CreatedAt = DateTime.Now;
            todo.IsCompleted = false;

            _context.TodoItems.Add(todo);
            await _context.SaveChangesAsync();

            return Json(todo);
        }

        [HttpPut]
        public async Task<IActionResult> Update([FromBody] TodoItem todo)
        {
            var existingTodo = await _context.TodoItems.FindAsync(todo.Id);
            if (existingTodo == null)
            {
                return NotFound();
            }

            existingTodo.Title = todo.Title;
            existingTodo.IsCompleted = todo.IsCompleted;

            await _context.SaveChangesAsync();

            return Json(existingTodo);
        }

        [HttpDelete]
        public async Task<IActionResult> Delete(int id)
        {
            var todo = await _context.TodoItems.FindAsync(id);
            if (todo == null)
            {
                return NotFound();
            }

            _context.TodoItems.Remove(todo);
            await _context.SaveChangesAsync();

            return Json(new { success = true });
        }
    }
}
