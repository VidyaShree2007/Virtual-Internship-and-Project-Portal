package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.Model.InternshipOutcome;
import Jupiter_Intern_Space_api.Repository.InternshipOutcomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/internship-outcomes")
@RequiredArgsConstructor
@CrossOrigin
public class InternshipOutcomeController {

    private final InternshipOutcomeRepository repository;

    private static final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/internship-documents/";

    // Create outcome with document upload
    @PostMapping("/upload")
    public InternshipOutcome uploadOutcome(
            @RequestParam String internshipTitle,
            @RequestParam String documentType,
            @RequestParam MultipartFile file) throws IOException {

        // Create directory if not exists
        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        // Generate unique file name
        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR + fileName);

        // Save file to storage
        Files.write(filePath, file.getBytes());

        // Save record in DB
        InternshipOutcome outcome = InternshipOutcome.builder()
                .internshipTitle(internshipTitle)
                .documentType(documentType)
                .document(filePath.toString())
                .build();

        return repository.save(outcome);
    }

    // Download document by internship title
    @GetMapping("/download/{title}")
    public org.springframework.http.ResponseEntity<org.springframework.core.io.Resource> downloadDocument(
            @PathVariable String title) throws IOException {

        // Decode URL
        title = java.net.URLDecoder.decode(title, java.nio.charset.StandardCharsets.UTF_8);

        String finalTitle = title;
        InternshipOutcome outcome = repository.findByInternshipTitleIgnoreCase(title)
                .stream()
                .findFirst()
                .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.NOT_FOUND,
                        "No document found for internship: " + finalTitle
                ));

        Path filePath = Paths.get(outcome.getDocument()).toAbsolutePath().normalize();

        if (!Files.exists(filePath)) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.NOT_FOUND,
                    "File not found on server"
            );
        }

        org.springframework.core.io.Resource resource =
                new org.springframework.core.io.UrlResource(filePath.toUri());

        String contentType = Files.probeContentType(filePath);
        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        return org.springframework.http.ResponseEntity.ok()
                .contentType(org.springframework.http.MediaType.parseMediaType(contentType))
                .header(org.springframework.http.HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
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

    // Delete
    @DeleteMapping("/{id}")
    public String deleteOutcome(@PathVariable Long id) {
        repository.deleteById(id);
        return "Internship outcome deleted successfully";
    }
}
