package Jupiter_Intern_Space_api.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "UserPayments")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Payments {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔹 Project Info
    @Column(nullable = false)
    private String projectTitle;

    @Column(nullable = false)
    private Double projectPrice;

    // 🔹 Payment Details
    @Column(nullable = false)
    private String paymentMode;  // Card / UPI / Cash

    private String cardName;
    private String cardNumber;
    private String expMonth;
    private String expYear;
    private String cvv;

    private String paymentStatus;  // SUCCESS / FAILED

    private LocalDateTime paymentDate;

    // 🔹 User Mapping (Many Payments -> One User)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}

