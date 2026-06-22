package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.Payments;
import Jupiter_Intern_Space_api.Model.User;
import Jupiter_Intern_Space_api.Repository.PaymentsRepository;
import Jupiter_Intern_Space_api.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/userpayments")
@CrossOrigin
public class PaymentsController {

    @Autowired
    private PaymentsRepository paymentRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Save Payment
    @PostMapping("/save/{userId}")
    public Payments savePayment(@PathVariable Long userId,
                               @RequestBody Payments payment) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        payment.setUser(user);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setPaymentStatus("SUCCESS");

        return paymentRepository.save(payment);
    }

    // ✅ Check if user has paid for a project
    @GetMapping("/check/{userId}/{projectTitle}")
    public boolean isPaymentDone(
            @PathVariable("userId") Long userId,
            @PathVariable("projectTitle") String projectTitle
    ) {

        return paymentRepository
                .findByUserIdAndProjectTitleAndPaymentStatus(
                        userId,
                        projectTitle,
                        "SUCCESS"
                )
                .isPresent();
    }


    // ✅ Get All Payments
    @GetMapping("/all")
    public List<Payments> getAllPayments() {
        return paymentRepository.findAll();
    }

    // ✅ Get Payments by User
    @GetMapping("/user/{userId}")
    public List<Payments> getPaymentsByUser(@PathVariable Long userId) {
        return paymentRepository.findByUserId(userId);
    }
}
