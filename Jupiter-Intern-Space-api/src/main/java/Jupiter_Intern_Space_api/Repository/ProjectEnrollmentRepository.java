package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.ProjectEnrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectEnrollmentRepository extends JpaRepository<ProjectEnrollment, Long> {
    List<ProjectEnrollment> findByUserId(Long userId);

    Optional<ProjectEnrollment> findByUserIdAndProjectId(Long userId, Long projectId);
}
