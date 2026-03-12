package ac.lk.foe.uoj.ims.service.IMPL;

import ac.lk.foe.uoj.ims.dto.RequestReviewDTO;
import ac.lk.foe.uoj.ims.dto.RequestSubmitDTO;
import ac.lk.foe.uoj.ims.entity.InventoryRequest;
import ac.lk.foe.uoj.ims.repo.InventoryRequestRepository;
import ac.lk.foe.uoj.ims.service.InventoryRequestService;
import ac.lk.foe.uoj.ims.utill.ServiceResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryRequestServiceIMPL implements InventoryRequestService {

    private final InventoryRequestRepository requestRepository;

    public InventoryRequestServiceIMPL(InventoryRequestRepository requestRepository) {
        this.requestRepository = requestRepository;
    }

    @Override
    public ServiceResponse submit(RequestSubmitDTO dto, Long requestedById) {
        try {
            InventoryRequest request = new InventoryRequest();
            request.setItemName(dto.getItemName());
            request.setItemType(dto.getItemType() != null ? dto.getItemType().toUpperCase() : "SIMPLE");
            request.setCategoryId(dto.getCategoryId());
            request.setDepartmentId(dto.getDepartmentId());
            request.setQuantity(dto.getQuantity());
            request.setPurpose(dto.getPurpose());
            request.setSpecifications(dto.getSpecifications());
            request.setRequestedById(requestedById);
            request.setStatus("SUBMITTED");
            requestRepository.save(request);
            return new ServiceResponse(true, "Request submitted successfully", null);
        } catch (Exception e) {
            return new ServiceResponse(false, "Failed to submit request: " + e.getMessage(), null);
        }
    }

    @Override
    public ServiceResponse review(Long requestId, RequestReviewDTO dto, Long labInChargeId) {
        return requestRepository.findById(requestId).map(req -> {
            if (!"SUBMITTED".equals(req.getStatus())) {
                return new ServiceResponse(false, "Request is not in SUBMITTED state", null);
            }
            req.setTechnicalRemarks(dto.getTechnicalRemarks());
            req.setLabInChargeId(labInChargeId);
            req.setStatus("REVIEWED");
            requestRepository.save(req);
            return new ServiceResponse(true, "Review submitted. Status: REVIEWED", null);
        }).orElse(new ServiceResponse(false, "Request not found", null));
    }

    @Override
    public ServiceResponse hodDecision(Long requestId, boolean approve, Long hodId) {
        return requestRepository.findById(requestId).map(req -> {
            if (!"REVIEWED".equals(req.getStatus())) {
                return new ServiceResponse(false, "Request must be in REVIEWED state for HOD decision", null);
            }
            req.setHodId(hodId);
            if (approve) {
                // CAPITAL items need further IMO approval; SIMPLE items are fully approved here
                req.setStatus("SIMPLE".equals(req.getItemType()) ? "HOD_APPROVED" : "HOD_APPROVED");
            } else {
                req.setStatus("REJECTED");
            }
            requestRepository.save(req);
            String msg = approve ? "Request approved by HOD" : "Request rejected by HOD";
            return new ServiceResponse(true, msg, null);
        }).orElse(new ServiceResponse(false, "Request not found", null));
    }

    @Override
    public ServiceResponse imoDecision(Long requestId, boolean approve, Long imoId) {
        return requestRepository.findById(requestId).map(req -> {
            if (!"HOD_APPROVED".equals(req.getStatus())) {
                return new ServiceResponse(false, "Request must be HOD_APPROVED for IMO decision", null);
            }
            if (!"CAPITAL".equals(req.getItemType())) {
                return new ServiceResponse(false, "IMO approval is only for CAPITAL items", null);
            }
            req.setImoId(imoId);
            req.setStatus(approve ? "IMO_APPROVED" : "REJECTED");
            requestRepository.save(req);
            String msg = approve ? "Request approved by IMO" : "Request rejected by IMO";
            return new ServiceResponse(true, msg, null);
        }).orElse(new ServiceResponse(false, "Request not found", null));
    }

    @Override
    public ServiceResponse purchase(Long requestId, RequestReviewDTO dto, Long maId) {
        return requestRepository.findById(requestId).map(req -> {
            boolean readyForPurchase = "HOD_APPROVED".equals(req.getStatus()) || "IMO_APPROVED".equals(req.getStatus());
            if (!readyForPurchase) {
                return new ServiceResponse(false, "Request is not in an approved state for purchase", null);
            }
            req.setMaId(maId);
            req.setPurchaseDetails(dto.getPurchaseDetails());
            req.setStatus("PURCHASED");
            requestRepository.save(req);
            return new ServiceResponse(true, "Purchase recorded. Status: PURCHASED", null);
        }).orElse(new ServiceResponse(false, "Request not found", null));
    }

    @Override
    public List<InventoryRequest> getAll() {
        return requestRepository.findAll();
    }

    @Override
    public List<InventoryRequest> getMyRequests(Long userId) {
        return requestRepository.findByRequestedById(userId);
    }

    @Override
    public List<InventoryRequest> getByStatus(String status) {
        return requestRepository.findByStatus(status.toUpperCase());
    }

    @Override
    public List<InventoryRequest> getByDepartment(Long deptId) {
        return requestRepository.findByDepartmentId(deptId);
    }
}
