package Jupiter_Intern_Space_api.Repository;

import Jupiter_Intern_Space_api.Model.PaymentManagement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentManagementRepository extends JpaRepository<PaymentManagement, Long> {
}

