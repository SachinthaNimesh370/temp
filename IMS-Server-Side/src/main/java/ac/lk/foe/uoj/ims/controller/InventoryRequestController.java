package ac.lk.foe.uoj.ims.controller;

import ac.lk.foe.uoj.ims.dto.RequestReviewDTO;
import ac.lk.foe.uoj.ims.dto.RequestSubmitDTO;
import ac.lk.foe.uoj.ims.entity.InventoryRequest;
import ac.lk.foe.uoj.ims.repo.UserRepository;
import ac.lk.foe.uoj.ims.service.InventoryRequestService;
import ac.lk.foe.uoj.ims.utill.ServiceResponse;
import ac.lk.foe.uoj.ims.utill.StandardResponce;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/request")
public class InventoryRequestController {

    private final InventoryRequestService requestService;
    private final UserRepository userRepository;

    public InventoryRequestController(InventoryRequestService requestService,
            UserRepository userRepository) {
        this.requestService = requestService;
        this.userRepository = userRepository;
    }

    // Helper: resolve current user's DB id from their email (JWT subject)
    private Long getCurrentUserId(Authentication auth) {
        return userRepository.findByEmail(auth.getName())
                .map(u -> u.getId()).orElse(null);
    }

    // Lab TO submits a new request
    @PostMapping("/submit")
    @PreAuthorize("hasAnyAuthority('LAB_TO','ADMIN')")
    public ResponseEntity<StandardResponce> submit(@RequestBody RequestSubmitDTO dto,
            Authentication auth) {
        Long userId = getCurrentUserId(auth);
        ServiceResponse response = requestService.submit(dto, userId);
        if (response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new StandardResponce(201, "Submitted", response.getObject(), null));
        }
        return ResponseEntity.badRequest()
                .body(new StandardResponce(400, "Failed", response.getObject(), null));
    }

    // Lab In-Charge adds technical remarks
    @PutMapping("/review/{id}")
    @PreAuthorize("hasAnyAuthority('LAB_IN_CHARGE','ADMIN')")
    public ResponseEntity<StandardResponce> review(@PathVariable("id") Long id,
            @RequestBody RequestReviewDTO dto,
            Authentication auth) {
        Long userId = getCurrentUserId(auth);
        ServiceResponse response = requestService.review(id, dto, userId);
        return buildResponse(response);
    }

    // HOD approves or rejects
    @PutMapping("/hod-decision/{id}")
    @PreAuthorize("hasAnyAuthority('HOD','ADMIN')")
    public ResponseEntity<StandardResponce> hodDecision(@PathVariable("id") Long id,
            @RequestParam("approve") boolean approve,
            Authentication auth) {
        Long userId = getCurrentUserId(auth);
        ServiceResponse response = requestService.hodDecision(id, approve, userId);
        return buildResponse(response);
    }

    // IMO finalises capital item requests
    @PutMapping("/imo-decision/{id}")
    @PreAuthorize("hasAnyAuthority('IMO','ADMIN')")
    public ResponseEntity<StandardResponce> imoDecision(@PathVariable("id") Long id,
            @RequestParam("approve") boolean approve,
            Authentication auth) {
        Long userId = getCurrentUserId(auth);
        ServiceResponse response = requestService.imoDecision(id, approve, userId);
        return buildResponse(response);
    }

    // MA records purchase details
    @PutMapping("/purchase/{id}")
    @PreAuthorize("hasAnyAuthority('MA','ADMIN')")
    public ResponseEntity<StandardResponce> purchase(@PathVariable("id") Long id,
            @RequestBody RequestReviewDTO dto,
            Authentication auth) {
        Long userId = getCurrentUserId(auth);
        ServiceResponse response = requestService.purchase(id, dto, userId);
        return buildResponse(response);
    }

    // Current user's own requests
    @GetMapping("/my")
    public ResponseEntity<StandardResponce> myRequests(Authentication auth) {
        Long userId = getCurrentUserId(auth);
        List<InventoryRequest> requests = requestService.getMyRequests(userId);
        return ResponseEntity.ok(new StandardResponce(200, "Success", requests, null));
    }

    // Filter by status
    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyAuthority('HOD','IMO','MA','LAB_IN_CHARGE','ADMIN')")
    public ResponseEntity<StandardResponce> byStatus(@PathVariable("status") String status) {
        List<InventoryRequest> requests = requestService.getByStatus(status);
        return ResponseEntity.ok(new StandardResponce(200, "Success", requests, null));
    }

    // All requests – IMO / Admin
    @GetMapping("/all")
    @PreAuthorize("hasAnyAuthority('IMO','ADMIN')")
    public ResponseEntity<StandardResponce> getAll() {
        List<InventoryRequest> requests = requestService.getAll();
        return ResponseEntity.ok(new StandardResponce(200, "Success", requests, null));
    }

    // By department
    @GetMapping("/department/{deptId}")
    @PreAuthorize("hasAnyAuthority('HOD','IMO','ADMIN')")
    public ResponseEntity<StandardResponce> byDepartment(@PathVariable("deptId") Long deptId) {
        List<InventoryRequest> requests = requestService.getByDepartment(deptId);
        return ResponseEntity.ok(new StandardResponce(200, "Success", requests, null));
    }

    private ResponseEntity<StandardResponce> buildResponse(ServiceResponse response) {
        if (response.isSuccess()) {
            return ResponseEntity.ok(new StandardResponce(200, "Success", response.getObject(), null));
        }
        return ResponseEntity.badRequest()
                .body(new StandardResponce(400, "Failed", response.getObject(), null));
    }
}
