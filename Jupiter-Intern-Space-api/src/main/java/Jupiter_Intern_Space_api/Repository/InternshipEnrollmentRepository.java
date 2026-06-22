package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.InternshipEnrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface InternshipEnrollmentRepository
        extends JpaRepository<InternshipEnrollment, Long> {

    // 🔍 Prevent duplicate enrollment
    Optional<InternshipEnrollment>
    findByUserIdAndInternshipId(Long userId, Long internshipId);

    // 📋 User enrollments
    List<InternshipEnrollment> findByUserId(Long userId);

    // 📋 Internship enrollments
    List<InternshipEnrollment> findByInternshipId(Long internshipId);

    @Query("SELECT ie.internship.id FROM InternshipEnrollment ie WHERE ie.user.id = :userId")
    List<Long> findEnrolledInternshipIdsByUserId(@Param("userId") Long userId);
}

