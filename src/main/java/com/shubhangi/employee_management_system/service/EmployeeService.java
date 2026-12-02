package com.shubhangi.employee_management_system.service;

import com.shubhangi.employee_management_system.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import com.shubhangi.employee_management_system.entity.Employee;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService{
    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository){
        this.employeeRepository = employeeRepository;
    }
    public Employee saveEmployee(Employee employee){
        return employeeRepository.save(employee);
    }
    public List<Employee> getAllEmployees(){
        return employeeRepository.findAll();
    }
    public Optional<Employee> getEmployeeById(Long id){
        return employeeRepository.findById(id);
    }
}