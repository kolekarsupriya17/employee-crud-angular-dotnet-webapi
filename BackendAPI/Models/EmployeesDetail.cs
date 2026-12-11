using System;
using System.Collections.Generic;

namespace ASPCoreWebAPICRUD.Models;

public partial class EmployeesDetail
{
    public int Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string Email { get; set; } = null!;

    public double Salary { get; set; }

    public DateOnly DateOfBirth { get; set; }

    public int? Age { get; set; }
}
