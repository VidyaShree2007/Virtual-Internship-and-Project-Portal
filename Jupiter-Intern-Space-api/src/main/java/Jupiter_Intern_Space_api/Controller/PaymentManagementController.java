package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.PaymentManagement;
import Jupiter_Intern_Space_api.Repository.PaymentManagementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PaymentManagementController {

    private final PaymentManagementRepository paymentManagementRepository;

    // 🔹 Get all payments
    @GetMapping("/all")
    public ResponseEntity<List<PaymentManagement>> getAllPayments() {
        return ResponseEntity.ok(paymentManagementRepository.findAll());
    }

    // 🔹 Add new payment
    @PostMapping("/add")
    public ResponseEntity<PaymentManagement> addPayment(
            @RequestBody PaymentManagement payment
    ) {
        PaymentManagement savedPayment = paymentManagementRepository.save(payment);
        return ResponseEntity.ok(savedPayment);
    }

    // 🔹 Update payment
    @PutMapping("/update/{id}")
    public ResponseEntity<PaymentManagement> updatePayment(
            @PathVariable Long id,
            @RequestBody PaymentManagement updatedPayment
    ) {
        return paymentManagementRepository.findById(id)
                .map(existingPayment -> {
                    existingPayment.setProjectTitle(updatedPayment.getProjectTitle());
                    existingPayment.setProjectPrice(updatedPayment.getProjectPrice());

                    PaymentManagement saved = paymentManagementRepository.save(existingPayment);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Delete payment
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        if (!paymentManagementRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        paymentManagementRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
