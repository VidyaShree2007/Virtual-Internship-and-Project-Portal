package Jupiter_Intern_Space_api.Model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "internships")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Internship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Basic Info
    private String title;                 // Internship Title
    private String mode;                  // Online / Offline
    private String domain;                // Technology / Domain
    private String duration;              // 4 / 6 / 8 / 12 Weeks

    // Schedule
    private LocalDateTime startDate;
    private LocalDateTime endDate;

    // Instructor
    private String instructorName;

    // Online Details
    private String meetingPlatform;       // Google Meet / Zoom / Teams
    private String meetingLink;
    private String meetingDays;            // Mon–Fri
    private String meetingTime;            // 7:00 PM – 8:30 PM IST

    // Description
    @Column(length = 2000)
    private String description;

    private String tools;                  // Tools & Technologies
    private Double fee;                    // Internship Fee

    // Other
    private String certificateProvided;    // Yes / No
    private String status;                 // Upcoming / Open / Closed
}

