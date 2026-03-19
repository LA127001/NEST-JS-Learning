import { Controller, Get, Param } from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeelist: EmployeeService) { }
    @Get()
    getEmployee() {
        // return 'Employee data fetched successfully'
        return this.employeelist.getAllEmployee();
    }
    @Get(':id')
    getEmployeebyId(@Param('id') id: string) {
        return this.employeelist.getIdEmployee(Number(id))
    }
    @Get('salary/:salary')
    getEmployeebySalary(@Param('salary') salary: string) {
        return this.employeelist.getSalaryEmployee(Number(salary))
    }
}
