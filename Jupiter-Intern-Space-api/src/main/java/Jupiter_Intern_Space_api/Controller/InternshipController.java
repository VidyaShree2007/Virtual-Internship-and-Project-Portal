package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.Internship;
import Jupiter_Intern_Space_api.Repository.InternshipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/internships")
@RequiredArgsConstructor
@CrossOrigin
public class InternshipController {

    private final InternshipRepository internshipRepository;

    // ➕ Add Internship
    @PostMapping("/add")
    public Internship addInternship(@RequestBody Internship internship) {
        return internshipRepository.save(internship);
    }

    // 📄 Get All Internships
    @GetMapping("/all")
    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }

    // ✏️ Update Internship
    @PutMapping("/{id}")
    public Internship updateInternship(
            @PathVariable Long id,
            @RequestBody Internship updatedInternship) {

        return internshipRepository.findById(id)
                .map(existing -> {
                    updatedInternship.setId(existing.getId());
                    return internshipRepository.save(updatedInternship);
                })
                .orElseThrow(() -> new RuntimeException("Internship not found with id " + id));
    }

    // ❌ Delete Internship
    @DeleteMapping("/{id}")
    public void deleteInternship(@PathVariable Long id) {
        internshipRepository.deleteById(id);
    }
}

