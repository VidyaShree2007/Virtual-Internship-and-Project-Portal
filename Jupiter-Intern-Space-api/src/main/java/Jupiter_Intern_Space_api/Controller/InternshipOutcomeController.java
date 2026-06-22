package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.InternshipOutcome;
import Jupiter_Intern_Space_api.Repository.InternshipOutcomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/internship-outcomes")
@RequiredArgsConstructor
@CrossOrigin
public class InternshipOutcomeController {

    private final InternshipOutcomeRepository repository;

    // Create
    @PostMapping
    public InternshipOutcome createOutcome(@RequestBody InternshipOutcome outcome) {
        return repository.save(outcome);
    }

    // Get all
    @GetMapping
    public List<InternshipOutcome> getAllOutcomes() {
        return repository.findAll();
    }

    // Get by ID
    @GetMapping("/{id}")
    public InternshipOutcome getOutcomeById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Outcome not found"));
    }

    // Get by Internship Title
    @GetMapping("/internship/{title}")
    public List<InternshipOutcome> getByInternshipTitle(@PathVariable String title) {
        return repository.findByInternshipTitle(title);
    }

    // Update
    @PutMapping("/{id}")
    public InternshipOutcome updateOutcome(
            @PathVariable Long id,
            @RequestBody InternshipOutcome updatedOutcome) {

        InternshipOutcome outcome = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Outcome not found"));
        outcome.setDescription(updatedOutcome.getDescription());

        return repository.save(outcome);
    }

    // Delete
    @DeleteMapping("/{id}")
    public String deleteOutcome(@PathVariable Long id) {
        repository.deleteById(id);
        return "Internship outcome deleted successfully";
    }
}

