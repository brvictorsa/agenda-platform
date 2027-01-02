import { describe, it, expect, vi } from "vitest";
import { ServiceOffering } from "@catalog/domain/entities/service-offering.js";
import { ServicePrice } from "@catalog/domain/value-objects/service-price.js";
import { ServiceDuration } from "@catalog/domain/value-objects/service-duration.js";
import { ServiceOfferingStatus } from "@catalog/domain/value-objects/service-offering-status.js";

describe("Catalog: Service Offering Unit Tests", () => {
    it('should create service offering with valid price and duration', () => {
        const serviceOffering = ServiceOffering.create({
            id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
            organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
            serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
            unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
            price: "100.00",
            durationMinutes: 30,
        });

        const updatePriceSpy = vi.spyOn(serviceOffering, "updatePrice");
        const updateDurationSpy = vi.spyOn(serviceOffering, "updateDuration");

        expect(serviceOffering).not.toBeNull();
        expect(serviceOffering.id).toEqual("01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e");
        expect(serviceOffering.organizationId).toEqual("01a2d48c-2ffe-7749-a330-432e21334cab");
        expect(serviceOffering.serviceId).toEqual("01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb");
        expect(serviceOffering.unitId).toEqual("01a2d48c-2ffe-7d9b-9573-7101b392e213");
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.INACTIVE);
        expect(serviceOffering.price).toEqual("100.00");
        expect(serviceOffering.durationMinutes).toEqual(30);
        expect(updatePriceSpy).not.toHaveBeenCalled();
        expect(updateDurationSpy).not.toHaveBeenCalled();

    });

    it('should reject a negative price', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "-2.45",
                durationMinutes: 30,
            })
        }).toThrow("Service price must be a non-negative decimal with up to 2 decimal places");
    });

    it('should reject an invalid decimal precision price', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.001",
                durationMinutes: 15,
            })
        }).toThrow("Service price must be a non-negative decimal with up to 2 decimal places");
    });

    it('should reject duration of zero', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: 0,
            })
        }).toThrow("Service duration must be an integer between 1 and 1440 minutes");
    });

    it('should reject duration over max value allowed: 1440', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: 1441,
            })
        }).toThrow("Service duration must be an integer between 1 and 1440 minutes");
    });

    it('should reject negative duration', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: -5,
            })
        }).toThrow("Service duration must be an integer between 1 and 1440 minutes");
    });

    it('should reject not integer duration', () => {
        expect(() => {
            ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: 30.5,
            })
        }).toThrow("Service duration must be an integer between 1 and 1440 minutes");
    });

    it('should accept updating price', () => {
        let serviceOffering = ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: 30,
        });
        
        const updatePriceSpy = vi.spyOn(serviceOffering, "updatePrice");

        expect(serviceOffering).toBeDefined();
        expect(serviceOffering.id).toEqual("01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e");
        expect(serviceOffering.price).toEqual("100.00");
        expect(updatePriceSpy).not.toHaveBeenCalled();

        // update price
        serviceOffering.updatePrice("250.20");
        expect(updatePriceSpy).toHaveBeenCalled();
        expect(updatePriceSpy).toHaveBeenCalledTimes(1);
        expect(serviceOffering.price).toEqual("250.20");
    });

    it('should accept updating duration', () => {
        let serviceOffering = ServiceOffering.create({
                id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
                organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
                serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
                unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
                price: "100.00",
                durationMinutes: 30,
        });

        const updateDurationSpy = vi.spyOn(serviceOffering, "updateDuration");
        
        expect(serviceOffering).toBeDefined();
        expect(serviceOffering.id).toEqual("01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e");
        expect(serviceOffering.durationMinutes).toEqual(30);
        expect(updateDurationSpy).not.toHaveBeenCalled();

        serviceOffering.updateDuration(45);
        expect(updateDurationSpy).toHaveBeenCalled();
        expect(updateDurationSpy).toHaveBeenCalledTimes(1);
        expect(serviceOffering.durationMinutes).toEqual(45);
    });

    it('should activate an existing service offering', () => {
        const serviceOffering = ServiceOffering.create({
            id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
            organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
            serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
            unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
            price: "100.00",
            durationMinutes: 30,
        });

        const activateSpy = vi.spyOn(serviceOffering, "activate");
        
        expect(serviceOffering).not.toBeNull();
        expect(serviceOffering.id).toEqual("01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e");
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.INACTIVE);
        expect(activateSpy).not.toHaveBeenCalled();

        // activate service offering
        serviceOffering.activate();
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.ACTIVE);
        expect(activateSpy).toHaveBeenCalled();
        expect(activateSpy).toHaveBeenCalledTimes(1);
    });

    it('should deactivate an existing service offering', () => {
        const serviceOffering = ServiceOffering.create({
            id: "01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e",
            organizationId: "01a2d48c-2ffe-7749-a330-432e21334cab",
            serviceId: "01a2d48c-2ffe-7f91-ac2d-3c9e4c7cd2bb",
            unitId: "01a2d48c-2ffe-7d9b-9573-7101b392e213",
            price: "100.00",
            durationMinutes: 30,
        });

        const deactivateSpy = vi.spyOn(serviceOffering, "deactivate");
        
        expect(serviceOffering).not.toBeNull();
        expect(serviceOffering.id).toEqual("01a2d48c-2ffe-7cad-8f5a-8fc6f08e9e8e");
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.INACTIVE);
        
        // activate service offering
        serviceOffering.activate();
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.ACTIVE);
        
        // deactivate service offering
        serviceOffering.deactivate();
        expect(serviceOffering.status).toEqual(ServiceOfferingStatus.INACTIVE);
        expect(deactivateSpy).toHaveBeenCalled();
        expect(deactivateSpy).toHaveBeenCalledTimes(1);
    });
});