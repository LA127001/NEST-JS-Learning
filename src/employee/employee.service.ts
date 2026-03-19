import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeeService {
    private employee = [
        {
            id: 101, name: "Nakul", salary: 30000
        },
        {
            id: 102, name: "Sidhu", salary: 40000
        },
        {
            id:103, name: "Shiv", salary: 60000
        }
    ];

    getAllEmployee(){
        return this.employee
    }

    getIdEmployee(id:number){
        return this.employee.find((employee) => employee.id === id)
    }
    getSalaryEmployee(salary:number){
        return this.employee.find((employee) => employee.salary === salary)
    }
}
