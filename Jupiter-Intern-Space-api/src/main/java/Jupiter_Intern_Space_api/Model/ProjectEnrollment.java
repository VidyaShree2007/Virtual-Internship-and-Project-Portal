package Jupiter_Intern_Space_api.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "project_enrollments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProjectEnrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private Long projectId;

    @Column(nullable = false, columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private java.time.LocalDateTime enrollmentDate;

    @PrePersist
    protected void onCreate() {
        this.enrollmentDate = java.time.LocalDateTime.now();
    }
}
