package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.ProjectEnrollment;
import Jupiter_Intern_Space_api.Repository.ProjectEnrollmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/project-enrollments")
@RequiredArgsConstructor
@CrossOrigin
public class ProjectEnrollmentController {

    private final ProjectEnrollmentRepository repository;

    @GetMapping("/user/{userId}/project-ids")
    public ResponseEntity<List<Long>> getUserProjectIds(
            @PathVariable("userId") Long userId
    ) {
        List<Long> projectIds = repository.findByUserId(userId).stream()
                .map(ProjectEnrollment::getProjectId)
                .collect(Collectors.toList());
        return ResponseEntity.ok(projectIds);
    }

    @PostMapping("/enroll")
    public ResponseEntity<ProjectEnrollment> enroll(
            @RequestParam("userId") Long userId,
            @RequestParam("projectId") Long projectId
    ) {
        ProjectEnrollment enrollment = repository
                .findByUserIdAndProjectId(userId, projectId)
                .orElseGet(() ->
                        repository.save(
                                new ProjectEnrollment(null, userId, projectId, null)
                        )
                );

        return ResponseEntity.status(201).body(enrollment);
    }
}

