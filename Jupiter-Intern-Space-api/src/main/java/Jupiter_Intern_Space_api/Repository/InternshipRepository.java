package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.Internship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InternshipRepository extends JpaRepository<Internship, Long> {
}
