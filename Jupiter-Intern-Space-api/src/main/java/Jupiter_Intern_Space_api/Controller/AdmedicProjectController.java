package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.AdmedicProject;
import Jupiter_Intern_Space_api.Repository.AdmedicProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admedic-projects")
@RequiredArgsConstructor
@CrossOrigin
public class AdmedicProjectController {

    private final AdmedicProjectRepository repository;

    @GetMapping("/all")
    public ResponseEntity<List<AdmedicProject>> getAll() {
        List<AdmedicProject> projects = repository.findAll();
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AdmedicProject> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/add")
    public ResponseEntity<AdmedicProject> create(@RequestBody AdmedicProject project) {
        AdmedicProject saved = repository.save(project);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AdmedicProject> update(@PathVariable Long id, @RequestBody AdmedicProject updatedProject) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setTechnologyname(updatedProject.getTechnologyname());
                    existing.setDescription(updatedProject.getDescription());
                    AdmedicProject saved = repository.save(existing);
                    return ResponseEntity.ok(saved);
                }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
