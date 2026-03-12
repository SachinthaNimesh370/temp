package ac.lk.foe.uoj.ims.service;

import ac.lk.foe.uoj.ims.dto.RequestReviewDTO;
import ac.lk.foe.uoj.ims.dto.RequestSubmitDTO;
import ac.lk.foe.uoj.ims.entity.InventoryRequest;
import ac.lk.foe.uoj.ims.utill.ServiceResponse;

import java.util.List;

public interface InventoryRequestService {
    // Lab TO submits a new request
    ServiceResponse submit(RequestSubmitDTO dto, Long requestedById);

    // Lab In-Charge adds technical remarks → status: REVIEWED
    ServiceResponse review(Long requestId, RequestReviewDTO dto, Long labInChargeId);

    // HOD approves or rejects → status: HOD_APPROVED | REJECTED
    ServiceResponse hodDecision(Long requestId, boolean approve, Long hodId);

    // IMO final approval for CAPITAL items → status: IMO_APPROVED | REJECTED
    ServiceResponse imoDecision(Long requestId, boolean approve, Long imoId);

    // MA records purchase details → status: PURCHASED
    ServiceResponse purchase(Long requestId, RequestReviewDTO dto, Long maId);

    // Query methods
    List<InventoryRequest> getAll();
    List<InventoryRequest> getMyRequests(Long userId);
    List<InventoryRequest> getByStatus(String status);
    List<InventoryRequest> getByDepartment(Long deptId);
}
