import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDetails } from "./components/employee-details/employee-details";

@Component({
  imports: [RouterOutlet, EmployeeDetails],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularCRUDwithWebAPI');
}
