package Jupiter_Intern_Space_api.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "internship_enrollments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternshipEnrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔗 User
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // 🔗 Internship
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "internship_id", nullable = false)
    private Internship internship;

    // 📌 Enrollment Status
    @Column(nullable = false)
    private String status; // PENDING, CONFIRMED, REJECTED

    // 🔔 Notification
    @Column(name = "notification_sent")
    private boolean notificationSent;

    // ⏰ Timestamps
    @Column(name = "enrolled_at")
    private LocalDateTime enrolledAt;

    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

    @PrePersist
    public void onCreate() {
        this.enrolledAt = LocalDateTime.now();
        this.lastUpdated = LocalDateTime.now();
        this.status = "PENDING";
        this.notificationSent = false;
    }

    @PreUpdate
    public void onUpdate() {
        this.lastUpdated = LocalDateTime.now();
    }
}
