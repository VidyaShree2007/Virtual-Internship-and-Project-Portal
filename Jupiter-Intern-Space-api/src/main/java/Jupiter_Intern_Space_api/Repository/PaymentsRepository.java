package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.Payments;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentsRepository extends JpaRepository<Payments, Long> {

    // 🔹 Get all payments by user
    List<Payments> findByUserId(Long userId);
    Optional<Payments> findByUserIdAndProjectTitleAndPaymentStatus(
            Long userId,
            String projectTitle,
            String paymentStatus
    );
}

