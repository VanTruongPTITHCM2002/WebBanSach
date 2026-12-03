import { Component } from "@angular/core";
import { EmployeeService } from "../employee/employee.service";
import { HeaderComponent } from "../header/header.component";
import { RouterLink, RouterOutlet } from "@angular/router";
import { HttpClientModule } from "@angular/common/http";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FooterComponent } from "../footer/footer.component";

@Component({
    selector: 'customer-layout',
    standalone: true,
    imports: [RouterOutlet, RouterLink, HttpClientModule, CommonModule
    ,FormsModule,HeaderComponent, FooterComponent
  ],
    templateUrl: './customer.component.html',
    styleUrl: './customer.component.css',
    providers: [EmployeeService]

})
export class CustomerLayoutComponent {

}