package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.InternshipOutcome;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InternshipOutcomeRepository extends JpaRepository<InternshipOutcome, Long> {

    List<InternshipOutcome> findByInternshipTitle(String internshipTitle);

    List<InternshipOutcome> findByInternshipTitleIgnoreCase(String title);

}

