package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.*;
import Jupiter_Intern_Space_api.Repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/internship-enrollments")
@RequiredArgsConstructor
@CrossOrigin
public class InternshipEnrollmentController {

    private final InternshipEnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final InternshipRepository internshipRepository;

    // ✅ Enroll user in internship
    @PostMapping("/enroll")
    public ResponseEntity<?> enrollInternship(
            @RequestParam("userId") Long userId,
            @RequestParam("internshipId") Long internshipId
    ) {
        // 🚫 Prevent duplicate enrollment
        if (enrollmentRepository
                .findByUserIdAndInternshipId(userId, internshipId)
                .isPresent()) {
            return ResponseEntity
                    .badRequest()
                    .body("User already enrolled in this internship");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Internship internship = internshipRepository.findById(internshipId)
                .orElseThrow(() -> new RuntimeException("Internship not found"));

        InternshipEnrollment enrollment = InternshipEnrollment.builder()
                .user(user)
                .internship(internship)
                .status("CONFIRMED")
                .notificationSent(true)
                .build();

        enrollmentRepository.save(enrollment);

        return ResponseEntity.ok("Internship enrollment successful");
    }

    // 🔄 Update enrollment status (Admin)
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable("id") Long id,
            @RequestParam("status") String status
    ) {
        return enrollmentRepository.findById(id)
                .map(enrollment -> {
                    enrollment.setStatus(status.toUpperCase());
                    enrollmentRepository.save(enrollment);
                    return ResponseEntity.ok(enrollment);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 📋 Get user enrollments
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<InternshipEnrollment>> getUserEnrollments(
            @PathVariable("userId") Long userId
    ) {
        return ResponseEntity.ok(
                enrollmentRepository.findByUserId(userId)
        );
    }

    // 📋 Get enrolled internship IDs
    @GetMapping("/user/{userId}/internship-ids")
    public ResponseEntity<List<Long>> getUserEnrolledInternshipIds(
            @PathVariable("userId") Long userId
    ) {
        return ResponseEntity.ok(
                enrollmentRepository.findEnrolledInternshipIdsByUserId(userId)
        );
    }

    // 📋 Admin: get all enrollments
    @GetMapping("/all")
    public ResponseEntity<List<InternshipEnrollment>> getAllEnrollments() {
        return ResponseEntity.ok(enrollmentRepository.findAll());
    }
}

