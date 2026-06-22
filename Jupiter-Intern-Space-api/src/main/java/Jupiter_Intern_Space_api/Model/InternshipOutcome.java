package Jupiter_Intern_Space_api.Model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "internship_outcomes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternshipOutcome {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String internshipTitle;

    @Column(length = 1000)
    private String description;

    @Column(name = "document_file_path", length = 500)
    private String document;

}
