package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.AdmedicProject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdmedicProjectRepository extends JpaRepository<AdmedicProject, Long> {
    // Additional query methods can be added here if needed
}
