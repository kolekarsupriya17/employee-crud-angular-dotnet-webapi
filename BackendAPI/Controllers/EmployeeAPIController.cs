using ASPCoreWebAPICRUD.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ASPCoreWebAPICRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeAPIController : ControllerBase
    {
        private readonly EmplyeeManagementContext dbContext;

        public EmployeeAPIController(EmplyeeManagementContext dbContext)
        {
            this.dbContext = dbContext;
        }

        [HttpGet]
        public async Task<ActionResult<List<EmployeesDetail>>> GetEmployees()
        {
            var data = await dbContext.EmployeesDetails.ToListAsync();
            return Ok(data);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EmployeesDetail>> GetEmployeeById(int id)
        {
            var employee = await dbContext.EmployeesDetails.FindAsync(id);
            if (employee == null)
            {
                return NotFound();
            }
            return Ok(employee);
        }

        [HttpPost]
        public async Task<ActionResult<EmployeesDetail>> CreateEmployee(EmployeesDetail emp)
        {
            await dbContext.EmployeesDetails.AddAsync(emp);
            await dbContext.SaveChangesAsync();
            return Ok(emp);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<EmployeesDetail>> UpdateEmployee(int id, EmployeesDetail emp)
        {
            if (id != emp.Id)
            {
                return BadRequest();
            }
            dbContext.Entry(emp).State = EntityState.Modified;
            await dbContext.SaveChangesAsync();
            return Ok(emp);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<EmployeesDetail>> DeleteEmployee(int id)
        {
            var emp = await dbContext.EmployeesDetails.FindAsync(id);
            if(emp == null)
            {
                return NotFound();
            }
            dbContext.EmployeesDetails.Remove(emp);
            await dbContext.SaveChangesAsync();
            return Ok();
        }
    }
}
