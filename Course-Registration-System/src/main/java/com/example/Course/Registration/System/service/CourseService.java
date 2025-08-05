package com.example.Course.Registration.System.service;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistry;
import com.example.Course.Registration.System.repository.CourseRepo;
import com.example.Course.Registration.System.repository.RegistryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
    @Autowired
    CourseRepo courseRepo;
    @Autowired
    RegistryRepo registryRepo;
    public List<Course> availableCourses() {
        return  courseRepo.findAll();
    }


    public List<CourseRegistry> enrolledStudents() {
        return registryRepo.findAll();
    }

    public void enrollCourse(String name, String emailId, String courseName) {
        CourseRegistry courseRegistry = new CourseRegistry(name,emailId,courseName);
        registryRepo.save(courseRegistry);
    }
}
