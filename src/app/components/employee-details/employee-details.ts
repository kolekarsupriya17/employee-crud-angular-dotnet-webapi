import { Component, inject, OnInit, signal, ChangeDetectorRef } from '@angular/core';
import { Employeeservice, Employee } from '../../services/employeeservice';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  imports: [FormsModule],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails implements OnInit {
  private employeeService = inject(Employeeservice);
  private cdr = inject(ChangeDetectorRef);
  employees = signal<Employee[]>([]);
  showAddForm = false;
  alertMessage: string | null = null;
  alertType: 'success' | 'danger' | 'warning' = 'success';
  editingEmployeeId: number | null = null;
  selectedEmployee: Employee | null = null;
  newEmployee: Employee = this.getEmptyEmployee();

  getEmptyEmployee(): Employee {
    return {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      salary: 0,
      dateOfBirth: '',
      age: 0
    }
  }

  startEdit(emp: Employee): void {
    this.editingEmployeeId = emp.id,
      this.newEmployee = {
        id: emp.id,
        firstName: emp.firstName,
        lastName: emp.lastName,
        email: emp.email,
        salary: emp.salary,
        dateOfBirth: emp.dateOfBirth,
        age: emp.age
      }
    this.showAddForm = true;
    this.selectedEmployee = null;
  }

  ngOnInit(): void {
    this.loadEmployees();
  }
  loadEmployees(): void {
    this.employeeService.getEmployee().subscribe({
      next: (data) => {
        this.employees.set(data);
        //this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching Employee', err);
      }
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    this.selectedEmployee = null;
  }
  saveEmployee(): void {
    if (!this.isFormValid()) {
      this.showAlert('Please fill all required fields with valid values', 'warning');
      return;
    }
    if (this.editingEmployeeId != null) {

      this.employeeService.updateEmployee(this.editingEmployeeId, this.newEmployee).subscribe({
        next: () => {
          this.resetForm();
          this.loadEmployees();
          this.showAlert('Employee updated successfully', 'success');
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error adding Employee', err);
          this.showAlert('Failed to update Employee', 'danger');
        }
      });
    }
    else {
      this.employeeService.addEmployee(this.newEmployee).subscribe({
        next: () => {
          this.newEmployee = this.getEmptyEmployee();
          this.showAddForm = false;
          this.loadEmployees();
          this.showAlert('Employee added successfully', 'success');
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error adding Employee', err);
          this.showAlert('Failed to add Employee', 'danger');
        }
      });
    }
  }

  deleteEmployee(id: number): void {
    const isConfirmed = confirm("Are you sure you want to delete this employee?");
    if (!isConfirmed) {
      return;
    }
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.loadEmployees();
        this.showAlert('Employee deleted successfully', 'success');
      },
      error: (err) => {
        console.error('Error adding Employee', err);
        this.showAlert('Failed to delete Employee', 'danger');
      }
    });
  }

  viewEmployee(emp: Employee): void {
    this.selectedEmployee = emp;
    this.showAddForm = false;
  }

  closeView(): void {
    this.selectedEmployee = null;
  }

  resetForm(): void {
    this.newEmployee = this.getEmptyEmployee();
    this.editingEmployeeId = null;
    this.showAddForm = false;
  }

  showAlert(message: string, type: 'success' | 'danger' | 'warning' = 'success'): void {
    this.alertMessage = message;
    this.alertType = type;
  }

  clearAlert(): void {
    this.alertMessage = null;
  }

  private isFormValid(): boolean {
    const emp = this.newEmployee;
    return (
      !!emp.firstName?.trim() &&
      !!emp.lastName?.trim() &&
      emp.age > 0 &&
      !!emp.email?.trim() &&
      emp.salary > 0 &&
      !!emp.dateOfBirth
    );
  }
}
