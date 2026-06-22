package Jupiter_Intern_Space_api.Model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "admedic_projects")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdmedicProject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "Technologyname")
    private String technologyname;

    @Column(name = "Description")
    private String description;
}
